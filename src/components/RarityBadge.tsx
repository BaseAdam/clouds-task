import { type Rarity, rarityLabels } from '@/lib/clouds/schemas';
import { cn } from '@/lib/utils';

export const rarityCardClassNames: Record<Rarity, string> = {
    legendary: 'border-legendary-outline bg-legendary-container',
    epic: 'border-epic-outline bg-epic-container',
    rare: 'border-rare-outline bg-rare-container',
    common: 'border-common-outline bg-common-container',
};

const rarityBadgeClassNames: Record<Rarity, string> = {
    legendary: 'bg-legendary text-on-legendary',
    epic: 'bg-epic text-on-epic',
    rare: 'bg-rare text-on-rare',
    common: 'bg-common text-on-common',
};

export function RarityBadge({
    rarity,
    className,
}: {
    rarity: Rarity;
    className?: string;
}) {
    return (
        <span
            className={cn(
                'inline-flex rounded-full px-3 py-0.5 text-xs font-bold tracking-wide uppercase',
                rarityBadgeClassNames[rarity],
                className,
            )}
        >
            {rarityLabels[rarity]}
        </span>
    );
}
