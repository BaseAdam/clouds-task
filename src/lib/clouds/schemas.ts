import { z } from 'zod';

export const RARITIES = ['legendary', 'epic', 'rare', 'common'] as const;
export const raritySchema = z.enum(RARITIES);
export type Rarity = z.infer<typeof raritySchema>;

export const rarityLabels: Record<Rarity, string> = {
    legendary: 'Legendarna',
    epic: 'Epicka',
    rare: 'Rzadka',
    common: 'Zwykła',
};

export const WEATHERS = [
    'sunny',
    'rainy',
    'stormy',
    'snowy',
    'foggy',
    'windy',
] as const;
export const weatherSchema = z.enum(WEATHERS);
export type Weather = z.infer<typeof weatherSchema>;

export const weatherLabels: Record<Weather, string> = {
    sunny: 'Słonecznie',
    rainy: 'Deszczowo',
    stormy: 'Burzowo',
    snowy: 'Śnieżnie',
    foggy: 'Mglisto',
    windy: 'Wietrznie',
};

const rawCloudSchema = z.object({
    id: z.string(),
    name: z.string(),
    rarity: raritySchema,
    weather: weatherSchema,
    accessory: z.string().nullable(),
    fluffiness: z.number().int(),
    description: z.string(),
    image_url: z.string(),
});

export const cloudSchema = rawCloudSchema.transform(
    ({ image_url, ...cloud }) => ({ ...cloud, imageUrl: image_url }),
);
export type Cloud = z.infer<typeof cloudSchema>;

export const cloudDetailsSchema = rawCloudSchema
    .extend({
        sightings_count: z.number().int(),
        last_spotted_on: z.iso.date().nullable(),
    })
    .transform(({ image_url, sightings_count, last_spotted_on, ...cloud }) => ({
        ...cloud,
        imageUrl: image_url,
        sightingsCount: sightings_count,
        lastSpottedOn: last_spotted_on,
    }));
export type CloudDetails = z.infer<typeof cloudDetailsSchema>;
