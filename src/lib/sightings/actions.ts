'use server';

import { refresh } from 'next/cache';
import { z } from 'zod';
import { api, ApiError } from '@/lib/api';
import { getRole } from '@/lib/session/role';
import {
    saveFailedMessage,
    type SightingField,
    sightingErrorMessages,
    sightingFormSchema,
} from './schemas';

type FieldErrors = Partial<Record<SightingField, string>>;

export type ActionResult =
    | { ok: true }
    | { ok: false; fieldErrors?: FieldErrors; message?: string };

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
        for (const [field, messages] of Object.entries(
            z.flattenError(parsed.error).fieldErrors,
        )) {
            fieldErrors[field as SightingField] = messages?.[0];
        }
        // Input that is not an object has no field to show the error at.
        return Object.keys(fieldErrors).length > 0
            ? { ok: false, fieldErrors }
            : { ok: false, message: saveFailedMessage };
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
        return { ok: false, message: saveFailedMessage };
    }

    refresh();
    return { ok: true };
}

// Maps a 422 body to Polish messages; null when any issue is unknown or there are none.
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
    return Object.keys(fieldErrors).length > 0 ? fieldErrors : null;
}
