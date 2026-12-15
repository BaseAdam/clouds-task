import type { Metadata } from 'next';
import { Suspense } from 'react';
import { getClouds } from '@/lib/clouds/queries';
import { getRole } from '@/lib/session/role';
import { AddSightingDialog } from './AddSightingDialog';
import { loadJournalSearchParams } from './search-params';
import { SightingList, SightingListSkeleton } from './SightingList';
import { WeatherFilter } from './WeatherFilter';

export const metadata: Metadata = { title: 'Dziennik' };

export default async function JournalPage({
    searchParams,
}: PageProps<'/dziennik'>) {
    const { pogoda } = await loadJournalSearchParams(searchParams);
    const role = await getRole();
    const clouds =
        role === 'observer' ? await getClouds({ rarity: null }) : null;

    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="flex flex-col gap-1">
                    <h1 className="text-2xl font-bold">Dziennik obserwacji</h1>
                    <p className="text-on-surface-variant">
                        Kiedy i gdzie udało się wypatrzyć chmurki.
                    </p>
                </div>
                {clouds && <AddSightingDialog clouds={clouds} />}
            </div>

            <WeatherFilter />

            {/* A new key shows the skeleton on every filter change instead of keeping the stale list. */}
            <Suspense key={pogoda.join()} fallback={<SightingListSkeleton />}>
                <SightingList weather={pogoda} />
            </Suspense>
        </div>
    );
}
