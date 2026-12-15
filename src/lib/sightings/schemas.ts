import { z } from 'zod';
import { raritySchema } from '@/lib/clouds/schemas';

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
