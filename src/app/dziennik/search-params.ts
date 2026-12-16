import {
    createLoader,
    parseAsNativeArrayOf,
    parseAsStringLiteral,
} from 'nuqs/server';
import { WEATHERS } from '@/lib/clouds/schemas';

export const journalSearchParams = {
    pogoda: parseAsNativeArrayOf(parseAsStringLiteral(WEATHERS)).withOptions({
        shallow: false,
    }),
};

export const loadJournalSearchParams = createLoader(journalSearchParams);
