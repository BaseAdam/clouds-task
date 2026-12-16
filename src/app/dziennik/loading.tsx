import { SightingListSkeleton } from './SightingList';

export default function JournalLoading() {
    return (
        <div className="flex flex-col gap-6">
            <div className="h-10 w-72 max-w-full animate-pulse rounded-full bg-surface-container-variant" />
            <div className="h-8 w-full max-w-xl animate-pulse rounded-full bg-surface-container-variant" />
            <SightingListSkeleton />
        </div>
    );
}
