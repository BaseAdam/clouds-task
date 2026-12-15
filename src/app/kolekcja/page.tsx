import type { Metadata } from 'next';
import { CloudCard } from '@/components/CloudCard';
import { getClouds } from '@/lib/clouds/queries';
import { RarityFilter } from './RarityFilter';
import { loadCollectionSearchParams } from './search-params';

export const metadata: Metadata = { title: 'Kolekcja' };

export default async function CollectionPage({
    searchParams,
}: PageProps<'/kolekcja'>) {
    const { rzadkosc } = await loadCollectionSearchParams(searchParams);
    const clouds = await getClouds({ rarity: rzadkosc });

    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-1">
                <h1 className="text-2xl font-bold">Kolekcja</h1>
                <p className="text-on-surface-variant">
                    Wszystkie chmurki, które można wypatrzeć na niebie.
                </p>
            </div>

            <RarityFilter />

            <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
                {clouds.map((cloud) => (
                    <li key={cloud.id}>
                        <CloudCard cloud={cloud} />
                    </li>
                ))}
            </ul>
        </div>
    );
}
