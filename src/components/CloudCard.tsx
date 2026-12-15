import Image from 'next/image';
import Link from 'next/link';
import { RarityBadge, rarityCardClassNames } from '@/components/RarityBadge';
import type { Cloud } from '@/lib/clouds/schemas';
import { cn } from '@/lib/utils';

export function CloudCard({ cloud }: { cloud: Cloud }) {
    return (
        <Link
            href={`/kolekcja/${cloud.id}`}
            className={cn(
                'flex h-full flex-col items-center gap-2 rounded-3xl border-2 p-4 text-center transition hover:-translate-y-1 hover:shadow-lg',
                rarityCardClassNames[cloud.rarity],
            )}
        >
            <Image
                src={cloud.imageUrl}
                alt={cloud.name}
                width={220}
                height={235}
                className="h-auto w-28 md:w-32"
            />
            <h2 className="text-lg font-bold">{cloud.name}</h2>
            <RarityBadge rarity={cloud.rarity} />
        </Link>
    );
}
