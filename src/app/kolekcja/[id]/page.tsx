import { ArrowLeftIcon } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { RarityBadge, rarityCardClassNames } from '@/components/RarityBadge';
import { getCloud } from '@/lib/clouds/queries';
import { weatherLabels } from '@/lib/clouds/schemas';
import { cn, formatDate } from '@/lib/utils';

export async function generateMetadata({
    params,
}: PageProps<'/kolekcja/[id]'>): Promise<Metadata> {
    const { id } = await params;
    const cloud = await getCloud(id);
    return { title: cloud?.name };
}

export default async function CloudPage({
    params,
}: PageProps<'/kolekcja/[id]'>) {
    const { id } = await params;
    const cloud = await getCloud(id);
    if (!cloud) notFound();

    return (
        <div className="flex flex-col gap-6">
            <Link
                href="/kolekcja"
                className="flex w-fit items-center gap-1 rounded-full text-sm font-bold text-primary hover:underline"
            >
                <ArrowLeftIcon className="size-4" aria-hidden />
                Wróć do kolekcji
            </Link>

            <article
                className={cn(
                    'grid gap-6 rounded-3xl border-2 p-6 md:grid-cols-[auto_1fr] md:gap-10 md:p-10',
                    rarityCardClassNames[cloud.rarity],
                )}
            >
                <Image
                    src={cloud.imageUrl}
                    alt=""
                    width={220}
                    height={235}
                    className="mx-auto h-auto w-48 md:w-64"
                    loading="eager"
                />

                <div className="flex flex-col gap-4">
                    <div className="flex flex-col items-start gap-2">
                        <RarityBadge rarity={cloud.rarity} />
                        <h1 className="text-2xl font-bold">{cloud.name}</h1>
                    </div>
                    <p className="text-lg">{cloud.description}</p>

                    <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
                        <dt className="font-bold">Pogoda</dt>
                        <dd>{weatherLabels[cloud.weather]}</dd>
                        <dt className="font-bold">Dodatek</dt>
                        <dd>{cloud.accessory ?? 'Bez dodatków'}</dd>
                        <dt className="font-bold">Puszystość</dt>
                        <dd>{cloud.fluffiness} / 5</dd>
                        <dt className="font-bold">Obserwacje</dt>
                        <dd>{cloud.sightingsCount}</dd>
                        <dt className="font-bold">Ostatnio widziana</dt>
                        <dd>
                            {cloud.lastSpottedOn
                                ? formatDate(cloud.lastSpottedOn)
                                : 'Jeszcze nikt jej nie wypatrzył'}
                        </dd>
                    </dl>
                </div>
            </article>
        </div>
    );
}
