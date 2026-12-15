export default function CollectionLoading() {
    return (
        <div className="flex flex-col gap-6" aria-busy>
            <span className="sr-only">Ładowanie kolekcji</span>
            <div className="h-10 w-48 animate-pulse rounded-full bg-surface-container-variant" />
            <div className="h-8 w-80 max-w-full animate-pulse rounded-full bg-surface-container-variant" />
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
                {Array.from({ length: 8 }, (_, index) => (
                    <div
                        key={index}
                        className="h-56 animate-pulse rounded-3xl bg-surface-container-variant"
                    />
                ))}
            </div>
        </div>
    );
}
