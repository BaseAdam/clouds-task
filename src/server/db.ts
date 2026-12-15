import 'server-only';

export const RARITIES = ['legendary', 'epic', 'rare', 'common'] as const;
export const WEATHERS = [
    'sunny',
    'rainy',
    'stormy',
    'snowy',
    'foggy',
    'windy',
] as const;

export type CloudRow = {
    id: string;
    name: string;
    rarity: (typeof RARITIES)[number];
    weather: (typeof WEATHERS)[number];
    accessory: string | null;
    fluffiness: number;
    description: string;
    image_url: string;
};

export type SightingRow = {
    id: number;
    cloud_id: string;
    spotted_on: string;
    place: string;
    note: string | null;
    created_at: string;
};

const cloudSeed: Omit<CloudRow, 'image_url'>[] = [
    {
        id: 'chmurbert',
        name: 'Chmurbert',
        rarity: 'legendary',
        weather: 'sunny',
        accessory: null,
        fluffiness: 5,
        description:
            'Legenda albumu. Pokazuje się tylko tym, którzy naprawdę uważnie patrzą w niebo. Podobno zna wszystkie chmurki z imienia.',
    },
    {
        id: 'burzyslaw',
        name: 'Burzysław',
        rarity: 'epic',
        weather: 'stormy',
        accessory: 'korona z błyskawic',
        fluffiness: 2,
        description:
            'Marszczy brwi i grzmi na całą okolicę, ale po burzy zawsze sprawdza, czy nikt nie zmókł.',
    },
    {
        id: 'teczomira',
        name: 'Tęczomira',
        rarity: 'epic',
        weather: 'rainy',
        accessory: 'wianek z kwiatów',
        fluffiness: 4,
        description:
            'Wychodzi zaraz po deszczu i zabiera ze sobą tęczę. Nikt nie wie, gdzie ją chowa przez resztę dnia.',
    },
    {
        id: 'sir-pierzasty',
        name: 'Sir Pierzasty',
        rarity: 'rare',
        weather: 'windy',
        accessory: 'cylinder z piórem i monokl',
        fluffiness: 3,
        description:
            'Najwyżej latający dżentelmen na niebie. Każdemu samolotowi mówi „dzień dobry”.',
    },
    {
        id: 'sniezyslaw',
        name: 'Śnieżysław',
        rarity: 'rare',
        weather: 'snowy',
        accessory: 'czapka z pomponem i szalik',
        fluffiness: 5,
        description:
            'Zimą sypie płatkami, latem tęskni. Lepi najlepsze bałwany w okolicy.',
    },
    {
        id: 'pogodynka',
        name: 'Pogodynka',
        rarity: 'rare',
        weather: 'sunny',
        accessory: 'okulary przeciwsłoneczne i mikrofon',
        fluffiness: 3,
        description:
            'Codziennie o 19:00 zapowiada pogodę. Zawsze trafnie, bo sama ją robi.',
    },
    {
        id: 'klebus',
        name: 'Kłębuś',
        rarity: 'common',
        weather: 'sunny',
        accessory: 'kaszkiet',
        fluffiness: 5,
        description:
            'Najbardziej puchata chmurka w albumie. Lubi długie popołudnia nad łąką.',
    },
    {
        id: 'mzyslaw',
        name: 'Mżysław',
        rarity: 'common',
        weather: 'rainy',
        accessory: 'parasolka i kalosze',
        fluffiness: 2,
        description:
            'Nie pada, tylko mży. Parasolkę nosi na wszelki wypadek, bo jest przezorny.',
    },
    {
        id: 'mgielka',
        name: 'Mgiełka',
        rarity: 'common',
        weather: 'foggy',
        accessory: null,
        fluffiness: 1,
        description:
            'Nieśmiała i trochę przezroczysta. Rano siedzi nisko nad polem i udaje, że jej nie ma.',
    },
    {
        id: 'kedziorek',
        name: 'Kędziorek',
        rarity: 'common',
        weather: 'sunny',
        accessory: 'kokarda',
        fluffiness: 5,
        description:
            'Wygląda jak owieczka i często pasie się w stadzie innych chmurek.',
    },
    {
        id: 'zefirek',
        name: 'Zefirek',
        rarity: 'common',
        weather: 'windy',
        accessory: 'czapka ze śmigłem',
        fluffiness: 2,
        description:
            'Nigdy nie stoi w miejscu. Kiedy się rozpędzi, śmigło na czapce kręci się samo.',
    },
    {
        id: 'puszek',
        name: 'Puszek',
        rarity: 'common',
        weather: 'snowy',
        accessory: 'nauszniki',
        fluffiness: 4,
        description: 'Zmarzluch. Nauszników nie zdejmuje nawet w lipcu.',
    },
];

const clouds: CloudRow[] = cloudSeed.map((cloud) => ({
    ...cloud,
    image_url: `/chmurki/${cloud.id}.svg`,
}));

const sighting = (
    id: number,
    cloud_id: string,
    spotted_on: string,
    place: string,
    note: string | null = null,
): SightingRow => ({
    id,
    cloud_id,
    spotted_on,
    place,
    note,
    created_at: `${spotted_on}T18:00:00Z`,
});

const sightings: SightingRow[] = [
    sighting(
        1,
        'teczomira',
        '2026-10-21',
        'Park miejski',
        'Tęcza w komplecie!',
    ),
    sighting(2, 'klebus', '2026-10-25', 'Plaża nad rzeką'),
    sighting(
        3,
        'pogodynka',
        '2026-10-28',
        'Dach bloku',
        'Zapowiadała słońce. Było słońce.',
    ),
    sighting(
        4,
        'puszek',
        '2026-11-03',
        'Górska chata',
        'Nauszniki różowe, potwierdzam.',
    ),
    sighting(5, 'sniezyslaw', '2026-11-03', 'Stok narciarski'),
    sighting(6, 'kedziorek', '2026-11-08', 'Pastwisko'),
    sighting(
        7,
        'zefirek',
        '2026-11-10',
        'Wzgórze z wiatrakami',
        'Śmigło kręciło się jak szalone.',
    ),
    sighting(8, 'mgielka', '2026-11-12', 'Pole koło lasu'),
    sighting(
        9,
        'burzyslaw',
        '2026-11-14',
        'Nad jeziorem',
        'Grzmiał, ale tylko trochę.',
    ),
    sighting(10, 'mzyslaw', '2026-11-19', 'Przystanek przy rynku'),
    sighting(
        11,
        'klebus',
        '2026-11-20',
        'Łąka za szkołą',
        'Kaszkiet na bakier.',
    ),
];

const globalForDb = globalThis as typeof globalThis & {
    albumDb?: {
        clouds: CloudRow[];
        sightings: SightingRow[];
    };
};

// Keeps the data across hot reloads in `next dev`; a server restart resets it.
export const db = (globalForDb.albumDb ??= { clouds, sightings });
