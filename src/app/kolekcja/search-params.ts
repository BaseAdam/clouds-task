import { createLoader, parseAsString } from 'nuqs/server';

export const collectionSearchParams = {
    rzadkosc: parseAsString.withOptions({ shallow: false }),
};

export const loadCollectionSearchParams = createLoader(collectionSearchParams);
