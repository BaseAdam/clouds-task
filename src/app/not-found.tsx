import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function NotFound() {
    return (
        <div className="flex flex-col items-center gap-4 py-16 text-center">
            <Image src="/chmurki/mgielka.svg" alt="" width={165} height={176} />
            <h1 className="text-2xl font-bold">Tu nic nie ma</h1>
            <p className="text-on-surface-variant">
                Ta chmurka chyba rozwiała się na wietrze.
            </p>
            <Button asChild>
                <Link href="/kolekcja">Wróć do kolekcji</Link>
            </Button>
        </div>
    );
}
