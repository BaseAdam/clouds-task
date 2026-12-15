import 'server-only';
import { type CloudRow, db, RARITIES, type SightingRow, WEATHERS } from './db';

export type ApiRequest = {
    method: 'GET' | 'POST';
    path: string;
    query: URLSearchParams;
    body?: unknown;
};

export type ApiResponse = { status: number; body: unknown };

type ValidationIssue = { type: string; loc: string[]; msg: string };

const json = (status: number, body: unknown = null): ApiResponse => ({
    status,
    body: structuredClone(body),
});

const invalid = (...detail: ValidationIssue[]) => json(422, { detail });

const notFound = () => json(404, { detail: 'Not Found' });

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function handle(request: ApiRequest): Promise<ApiResponse> {
    const [, resource, id] = request.path.split('/');
    await sleep(
        resource === 'sightings' && request.method === 'GET' ? 1500 : 300,
    );

    switch (`${request.method} /${resource}${id ? '/:id' : ''}`) {
        case 'GET /clouds':
            return listClouds(request.query);
        case 'GET /clouds/:id':
            return getCloud(id);
        case 'GET /sightings':
            return listSightings(request.query);
        case 'POST /sightings':
            return createSighting(request.body);
        default:
            return notFound();
    }
}

function isOneOf<T extends string>(values: readonly T[], value: unknown) {
    return values.find((item) => item === value);
}

function listClouds(query: URLSearchParams) {
    const rarity = query.get('rarity');
    if (rarity !== null && !isOneOf(RARITIES, rarity)) {
        return invalid({
            type: 'enum',
            loc: ['query', 'rarity'],
            msg: `Input should be ${RARITIES.join(', ')}`,
        });
    }
    const clouds = db.clouds
        .filter((cloud) => rarity === null || cloud.rarity === rarity)
        .toSorted(
            (a, b) =>
                RARITIES.indexOf(a.rarity) - RARITIES.indexOf(b.rarity) ||
                a.name.localeCompare(b.name, 'pl'),
        );
    return json(200, clouds);
}

function getCloud(id: string) {
    const cloud = db.clouds.find((item) => item.id === id);
    if (!cloud) return notFound();
    const spotted = db.sightings
        .filter((sighting) => sighting.cloud_id === id)
        .map((sighting) => sighting.spotted_on)
        .toSorted();
    return json(200, {
        ...cloud,
        sightings_count: spotted.length,
        last_spotted_on: spotted.at(-1) ?? null,
    });
}

function withCloud(sighting: SightingRow) {
    const { cloud_id, ...rest } = sighting;
    const cloud = db.clouds.find((item) => item.id === cloud_id) as CloudRow;
    return {
        ...rest,
        cloud: {
            id: cloud.id,
            name: cloud.name,
            rarity: cloud.rarity,
            weather: cloud.weather,
            image_url: cloud.image_url,
        },
    };
}

function listSightings(query: URLSearchParams) {
    const weather = query.getAll('weather');
    const unknown = weather.find((value) => !isOneOf(WEATHERS, value));
    if (unknown !== undefined) {
        return invalid({
            type: 'enum',
            loc: ['query', 'weather'],
            msg: `Input should be ${WEATHERS.join(', ')}`,
        });
    }
    const sightings = db.sightings
        .map(withCloud)
        .filter(
            (sighting) =>
                weather.length === 0 ||
                weather.includes(sighting.cloud.weather),
        )
        .toSorted(
            (a, b) =>
                b.spotted_on.localeCompare(a.spotted_on) ||
                b.created_at.localeCompare(a.created_at),
        );
    return json(200, sightings);
}

function createSighting(body: unknown) {
    const input = (
        typeof body === 'object' && body !== null ? body : {}
    ) as Record<string, unknown>;
    const issues: ValidationIssue[] = [];
    const issue = (field: string, type: string, msg: string) =>
        issues.push({ type, loc: ['body', field], msg });

    const cloud = db.clouds.find((item) => item.id === input.cloud_id);
    if (typeof input.cloud_id !== 'string' || input.cloud_id === '') {
        issue('cloud_id', 'missing', 'Field required');
    } else if (!cloud) {
        issue('cloud_id', 'unknown_cloud', 'Cloud does not exist');
    }

    // sv-SE formats as YYYY-MM-DD in the server's time zone, like a date
    // input does; toISOString would switch days at UTC midnight.
    const today = new Date().toLocaleDateString('sv-SE');
    const spottedOn = input.spotted_on;
    if (typeof spottedOn !== 'string' || spottedOn === '') {
        issue('spotted_on', 'missing', 'Field required');
    } else if (
        !/^\d{4}-\d{2}-\d{2}$/.test(spottedOn) ||
        Number.isNaN(Date.parse(spottedOn))
    ) {
        issue('spotted_on', 'date_parsing', 'Input should be a valid date');
    } else if (spottedOn > today) {
        issue('spotted_on', 'date_in_future', 'Date cannot be in the future');
    }

    const place = typeof input.place === 'string' ? input.place.trim() : '';
    if (place === '') {
        issue('place', 'missing', 'Field required');
    } else if (place.length > 80) {
        issue('place', 'string_too_long', 'At most 80 characters');
    }

    const note =
        typeof input.note === 'string' && input.note.trim() !== ''
            ? input.note.trim()
            : null;
    if (note !== null && note.length > 500) {
        issue('note', 'string_too_long', 'At most 500 characters');
    }

    if (issues.length > 0) return invalid(...issues);

    const duplicate = db.sightings.some(
        (sighting) =>
            sighting.cloud_id === input.cloud_id &&
            sighting.spotted_on === spottedOn,
    );
    if (duplicate) {
        return invalid({
            type: 'already_spotted',
            loc: ['body', 'cloud_id'],
            msg: 'This cloud was already spotted on that day',
        });
    }

    const sighting: SightingRow = {
        id: Math.max(0, ...db.sightings.map((item) => item.id)) + 1,
        cloud_id: String(input.cloud_id),
        spotted_on: String(spottedOn),
        place,
        note,
        created_at: new Date().toISOString(),
    };
    db.sightings.push(sighting);
    return json(201, withCloud(sighting));
}
