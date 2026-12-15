import 'server-only';
import { type ApiRequest, handle } from '@/server/router';

export class ApiError extends Error {
    constructor(
        readonly status: number,
        readonly body: unknown,
    ) {
        super(`API responded with ${status}`);
        this.name = 'ApiError';
    }
}

type Query = Record<string, string | readonly string[] | null | undefined>;

async function request(
    method: ApiRequest['method'],
    path: string,
    { query = {}, body }: { query?: Query; body?: unknown } = {},
): Promise<unknown> {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(query)) {
        if (value) params.set(key, String(value));
    }

    const response = await handle({ method, path, query: params, body });
    if (response.status >= 400) {
        throw new ApiError(response.status, response.body);
    }
    return response.body;
}

export const api = {
    get: (path: string, query?: Query) => request('GET', path, { query }),
    post: (path: string, body: unknown) => request('POST', path, { body }),
};
