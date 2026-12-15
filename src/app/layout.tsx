import type { Metadata } from 'next';
import { Nunito } from 'next/font/google';
import { NuqsAdapter } from 'nuqs/adapters/next/app';
import { Header } from '@/components/Header';
import './globals.css';

const nunito = Nunito({
    subsets: ['latin', 'latin-ext'],
    variable: '--font-nunito',
});

export const metadata: Metadata = {
    title: { default: 'Album chmurek', template: '%s | Album chmurek' },
    description: 'Kolekcja chmurek do wypatrywania na niebie.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
    return (
        <html lang="pl" className={nunito.variable}>
            <body>
                <NuqsAdapter>
                    <Header />
                    <main className="mx-auto w-full max-w-6xl px-4 py-6 md:px-8 md:py-10">
                        {children}
                    </main>
                </NuqsAdapter>
            </body>
        </html>
    );
}
