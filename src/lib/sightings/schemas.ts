import { z } from 'zod';
import { raritySchema } from '@/lib/clouds/schemas';
import { todayIsoDate } from '@/lib/utils';

export const sightingSchema = z
    .object({
        id: z.number().int(),
        cloud: z
            .object({
                id: z.string(),
                name: z.string(),
                rarity: raritySchema,
                image_url: z.string(),
            })
            .transform(({ image_url, ...cloud }) => ({
                ...cloud,
                imageUrl: image_url,
            })),
        spotted_on: z.iso.date(),
        place: z.string(),
        note: z.string().nullable(),
    })
    .transform(({ spotted_on, ...sighting }) => ({
        ...sighting,
        spottedOn: spotted_on,
    }));
export type Sighting = z.infer<typeof sightingSchema>;

export const sightingErrorMessages = {
    cloudId: {
        missing: 'Wybierz chmurkę.',
        unknown_cloud: 'Nie ma takiej chmurki.',
        already_spotted: 'Ta chmurka ma już obserwację z tego dnia.',
    },
    spottedOn: {
        missing: 'Podaj datę.',
        date_parsing: 'Podaj poprawną datę.',
        date_in_future: 'Data nie może być z przyszłości.',
    },
    place: {
        missing: 'Podaj miejsce.',
        string_too_long: 'Miejsce może mieć najwyżej 80 znaków.',
    },
    note: {
        string_too_long: 'Notatka może mieć najwyżej 500 znaków.',
    },
};

export const saveFailedMessage =
    'Nie udało się zapisać obserwacji. Spróbuj ponownie.';

const messages = sightingErrorMessages;

export const sightingFormSchema = z.object({
    cloudId: z.string().min(1, messages.cloudId.missing),
    spottedOn: z
        .string()
        .min(1, messages.spottedOn.missing)
        .pipe(z.iso.date(messages.spottedOn.date_parsing))
        .refine(
            (date) => date <= todayIsoDate(),
            messages.spottedOn.date_in_future,
        ),
    place: z
        .string()
        .trim()
        .min(1, messages.place.missing)
        .max(80, messages.place.string_too_long),
    note: z.string().trim().max(500, messages.note.string_too_long),
});
export type SightingField = keyof z.input<typeof sightingFormSchema>;
