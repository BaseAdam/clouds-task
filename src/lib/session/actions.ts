'use server';

import { cookies } from 'next/headers';
import { ROLE_COOKIE, roleSchema } from './role';

export async function setRole(formData: FormData) {
    const role = roleSchema.safeParse(formData.get('role'));
    if (!role.success) return;

    const cookieStore = await cookies();
    cookieStore.set(ROLE_COOKIE, role.data, {
        httpOnly: true,
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 60 * 24 * 365,
    });
}
