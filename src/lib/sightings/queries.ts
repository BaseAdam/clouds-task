import 'server-only';
import { z } from 'zod';
import { api } from '@/lib/api';
import type { Weather } from '@/lib/clouds/schemas';
import { sightingSchema } from './schemas';

export async function getSightings({ weather }: { weather: Weather[] }) {
    const body = await api.get('/sightings', { weather });
    return z.array(sightingSchema).parse(body);
}
