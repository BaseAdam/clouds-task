import 'server-only';
import { cookies } from 'next/headers';
import { z } from 'zod';

export const ROLE_COOKIE = 'role';

export const roleSchema = z.enum(['guest', 'observer']);
export type Role = z.infer<typeof roleSchema>;

export const roleLabels: Record<Role, string> = {
    guest: 'Gość',
    observer: 'Obserwator',
};

export async function getRole(): Promise<Role> {
    const cookieStore = await cookies();
    const role = roleSchema.safeParse(cookieStore.get(ROLE_COOKIE)?.value);
    return role.success ? role.data : 'observer';
}
