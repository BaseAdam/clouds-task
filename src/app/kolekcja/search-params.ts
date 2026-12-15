import { createLoader, parseAsString } from 'nuqs/server';

export const collectionSearchParams = {
    rzadkosc: parseAsString,
};

export const loadCollectionSearchParams = createLoader(collectionSearchParams);
