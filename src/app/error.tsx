'use client';

import Image from 'next/image';
import { useEffect } from 'react';
import { Button } from '@/components/ui/button';

export default function Error({
    error,
    retry,
}: {
    error: unknown;
    retry: () => void;
}) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <div className="flex flex-col items-center gap-4 py-16 text-center">
            <Image
                src="/chmurki/burzyslaw.svg"
                alt=""
                width={165}
                height={176}
            />
            <h1 className="text-2xl font-bold">Coś poszło nie tak</h1>
            <p className="text-on-surface-variant">
                Burzysław namieszał na niebie. Spróbuj jeszcze raz.
            </p>
            <Button onClick={retry}>Spróbuj ponownie</Button>
        </div>
    );
}
