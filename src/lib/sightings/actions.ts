'use server';

import { refresh } from 'next/cache';
import { z } from 'zod';
import { api, ApiError } from '@/lib/api';
import { getRole } from '@/lib/session/role';
import {
    type SightingField,
    sightingErrorMessages,
    sightingFormSchema,
} from './schemas';

type FieldErrors = Partial<Record<SightingField, string>>;

export type ActionResult =
    | { ok: true }
    | { ok: false; fieldErrors?: FieldErrors; message?: string };

const saveFailed = 'Nie udało się zapisać obserwacji. Spróbuj ponownie.';

const apiFields: Partial<Record<string, SightingField>> = {
    cloud_id: 'cloudId',
    spotted_on: 'spottedOn',
    place: 'place',
    note: 'note',
};

const validationErrorSchema = z.object({
    detail: z.array(z.object({ type: z.string(), loc: z.array(z.string()) })),
});

export async function addSighting(input: unknown): Promise<ActionResult> {
    // The API accepts writes from anyone, so the role is checked here.
    if ((await getRole()) !== 'observer') {
        return {
            ok: false,
            message: 'Tylko Obserwator może dodawać obserwacje.',
        };
    }

    const parsed = sightingFormSchema.safeParse(input);
    if (!parsed.success) {
        const fieldErrors: FieldErrors = {};
        for (const issue of parsed.error.issues) {
            fieldErrors[issue.path[0] as SightingField] ??= issue.message;
        }
        return { ok: false, fieldErrors };
    }

    const { cloudId, spottedOn, place, note } = parsed.data;
    try {
        await api.post('/sightings', {
            cloud_id: cloudId,
            spotted_on: spottedOn,
            place,
            note,
        });
    } catch (error) {
        const fieldErrors =
            error instanceof ApiError && error.status === 422
                ? toFieldErrors(error.body)
                : null;
        if (fieldErrors) return { ok: false, fieldErrors };
        console.error(error);
        return { ok: false, message: saveFailed };
    }

    refresh();
    return { ok: true };
}

// Maps a 422 body to Polish messages; null when any issue is unknown.
function toFieldErrors(body: unknown): FieldErrors | null {
    const parsed = validationErrorSchema.safeParse(body);
    if (!parsed.success) return null;

    const fieldErrors: FieldErrors = {};
    for (const { type, loc } of parsed.data.detail) {
        const field = apiFields[loc[1]];
        if (!field) return null;
        const fieldMessages: Partial<Record<string, string>> =
            sightingErrorMessages[field];
        const message = fieldMessages[type];
        if (!message) return null;
        fieldErrors[field] ??= message;
    }
    return fieldErrors;
}
