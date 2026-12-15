'use server';

import { cookies } from 'next/headers';
import { ROLE_COOKIE } from './role';

export async function setRole(formData: FormData) {
    const cookieStore = await cookies();
    cookieStore.set(ROLE_COOKIE, String(formData.get('role')), {
        httpOnly: true,
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 60 * 24 * 365,
    });
}
