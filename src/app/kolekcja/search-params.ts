import { createLoader, parseAsStringLiteral } from 'nuqs/server';
import { RARITIES } from '@/lib/clouds/schemas';

export const collectionSearchParams = {
    rzadkosc: parseAsStringLiteral(RARITIES).withOptions({ shallow: false }),
};

export const loadCollectionSearchParams = createLoader(collectionSearchParams);
