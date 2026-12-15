import 'server-only';
import { cache } from 'react';
import { z } from 'zod';
import { api, ApiError } from '@/lib/api';
import { cloudDetailsSchema, cloudSchema } from './schemas';

export async function getClouds({ rarity }: { rarity: string | null }) {
    const body = await api.get('/clouds', { rarity });
    return z.array(cloudSchema).parse(body);
}

export const getCloud = cache(async (id: string) => {
    try {
        const body = await api.get(`/clouds/${encodeURIComponent(id)}`);
        return cloudDetailsSchema.parse(body);
    } catch (error) {
        if (error instanceof ApiError && error.status === 404) return null;
        throw error;
    }
});
