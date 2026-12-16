import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { setRole } from '@/lib/session/actions';
import { getRole, roleLabels, roleSchema } from '@/lib/session/role';

export async function Header() {
    const currentRole = await getRole();

    return (
        <header className="border-b-2 border-outline-variant bg-surface-container">
            <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3 md:px-8">
                <Link
                    href="/kolekcja"
                    className="flex items-center gap-2 rounded-full text-lg font-bold"
                >
                    <Image
                        src="/chmurki/chmurbert.svg"
                        alt=""
                        width={44}
                        height={47}
                    />
                    Album chmurek
                </Link>

                <div className="flex w-full flex-wrap items-center gap-x-3 gap-y-2 min-[426px]:contents">
                    <nav aria-label="Główna" className="flex gap-1">
                        <Button
                            asChild
                            variant="ghost"
                            size="sm"
                            className="max-[426px]:px-2"
                        >
                            <Link href="/kolekcja">Kolekcja</Link>
                        </Button>
                        <Button
                            asChild
                            variant="ghost"
                            size="sm"
                            className="max-[426px]:px-2"
                        >
                            <Link href="/dziennik">Dziennik</Link>
                        </Button>
                    </nav>

                    <form action={setRole} className="ml-auto">
                        <fieldset className="flex items-center gap-1 rounded-full border-2 border-outline-variant bg-surface-container p-1">
                            <legend className="sr-only">Rola</legend>
                            {roleSchema.options.map((role) => (
                                <Button
                                    key={role}
                                    name="role"
                                    value={role}
                                    size="sm"
                                    className="max-[426px]:px-2"
                                    variant={
                                        role === currentRole
                                            ? 'primary'
                                            : 'ghost'
                                    }
                                    aria-pressed={role === currentRole}
                                >
                                    {roleLabels[role]}
                                </Button>
                            ))}
                        </fieldset>
                    </form>
                </div>
            </div>
        </header>
    );
}
