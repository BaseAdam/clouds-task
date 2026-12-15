import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { RarityBadge, rarityCardClassNames } from '@/components/RarityBadge';
import { Button } from '@/components/ui/button';
import type { Weather } from '@/lib/clouds/schemas';
import { getSightings } from '@/lib/sightings/queries';
import { cn, formatDate } from '@/lib/utils';

export async function SightingList({ weather }: { weather: Weather[] }) {
    const sightings = await getSightings({ weather });

    if (sightings.length === 0) {
        return weather.length > 0 ? (
            <EmptyState
                title="Brak obserwacji"
                description="Żadna obserwacja nie pasuje do wybranej pogody."
            >
                <Button asChild variant="outline">
                    <Link href="/dziennik">Wyczyść filtr</Link>
                </Button>
            </EmptyState>
        ) : (
            <EmptyState
                title="Dziennik jest pusty"
                description="Nikt jeszcze nie zapisał żadnej obserwacji."
            />
        );
    }

    return (
        <ul className="grid gap-4 md:grid-cols-2">
            {sightings.map((sighting) => (
                <li key={sighting.id}>
                    <article
                        className={cn(
                            'flex h-full gap-4 rounded-3xl border-2 p-4',
                            rarityCardClassNames[sighting.cloud.rarity],
                        )}
                    >
                        <Image
                            src={sighting.cloud.imageUrl}
                            alt=""
                            width={220}
                            height={235}
                            className="h-auto w-20 shrink-0 self-start"
                        />
                        <div className="flex min-w-0 flex-col items-start gap-1">
                            <h2 className="text-lg font-bold">
                                <Link
                                    href={`/kolekcja/${sighting.cloud.id}`}
                                    className="rounded-full hover:underline"
                                >
                                    {sighting.cloud.name}
                                </Link>
                            </h2>
                            <RarityBadge rarity={sighting.cloud.rarity} />
                            <p className="text-sm wrap-break-word text-on-surface-variant">
                                <time dateTime={sighting.spottedOn}>
                                    {formatDate(sighting.spottedOn)}
                                </time>
                                {' · '}
                                {sighting.place}
                            </p>
                            {sighting.note && (
                                <p className="wrap-break-word">
                                    {sighting.note}
                                </p>
                            )}
                        </div>
                    </article>
                </li>
            ))}
        </ul>
    );
}

export function SightingListSkeleton() {
    return (
        <div className="grid gap-4 md:grid-cols-2" aria-busy>
            <span className="sr-only">Ładowanie dziennika</span>
            {Array.from({ length: 4 }, (_, index) => (
                <div
                    key={index}
                    className="h-36 animate-pulse rounded-3xl bg-surface-container-variant"
                />
            ))}
        </div>
    );
}

function EmptyState({
    title,
    description,
    children,
}: {
    title: string;
    description: string;
    children?: ReactNode;
}) {
    return (
        <div className="flex flex-col items-center gap-4 py-12 text-center">
            <Image src="/chmurki/mgielka.svg" alt="" width={165} height={176} />
            <h2 className="text-lg font-bold">{title}</h2>
            <p className="text-on-surface-variant">{description}</p>
            {children}
        </div>
    );
}
