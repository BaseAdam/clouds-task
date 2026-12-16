export default function CloudLoading() {
    return (
        <div className="flex flex-col gap-6" aria-busy>
            <span className="sr-only">Ładowanie chmurki</span>
            <div className="h-5 w-36 animate-pulse rounded-full bg-surface-container-variant" />
            <div className="h-96 animate-pulse rounded-3xl bg-surface-container-variant" />
        </div>
    );
}
