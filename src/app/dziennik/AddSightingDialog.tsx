'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { PlusIcon } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import type { Cloud } from '@/lib/clouds/schemas';
import { type ActionResult, addSighting } from '@/lib/sightings/actions';
import {
    saveFailedMessage,
    type SightingField,
    sightingFormSchema,
} from '@/lib/sightings/schemas';
import { todayIsoDate } from '@/lib/utils';

export function AddSightingDialog({ clouds }: { clouds: Cloud[] }) {
    const [open, setOpen] = useState(false);
    const [status, setStatus] = useState('');

    return (
        <div className="flex flex-wrap items-center gap-y-3">
            <output className="text-sm text-on-surface-variant not-empty:me-3">
                {status}
            </output>
            <Dialog
                open={open}
                onOpenChange={(nextOpen) => {
                    setOpen(nextOpen);
                    if (nextOpen) setStatus('');
                }}
            >
                <DialogTrigger asChild>
                    <Button>
                        <PlusIcon aria-hidden />
                        Dodaj obserwację
                    </Button>
                </DialogTrigger>
                <DialogContent>
                    <DialogTitle>Dodaj obserwację</DialogTitle>
                    <DialogDescription>
                        Zapisz, kiedy i gdzie udało się wypatrzyć chmurkę.
                    </DialogDescription>
                    {/* Mounted only while open, so every opening starts with a fresh form and today's date. */}
                    <AddSightingForm
                        clouds={clouds}
                        onSuccess={() => {
                            setOpen(false);
                            setStatus('Dodano obserwację.');
                        }}
                    />
                </DialogContent>
            </Dialog>
        </div>
    );
}

function AddSightingForm({
    clouds,
    onSuccess,
}: {
    clouds: Cloud[];
    onSuccess: () => void;
}) {
    const {
        register,
        handleSubmit,
        setError,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: zodResolver(sightingFormSchema),
        defaultValues: {
            cloudId: '',
            spottedOn: todayIsoDate(),
            place: '',
            note: '',
        },
    });

    const onSubmit = handleSubmit(async (values) => {
        // A rejected call (offline, server error) would otherwise leave the form silent.
        const result = await addSighting(values).catch(
            (error: unknown): ActionResult => {
                console.error(error);
                return { ok: false, message: saveFailedMessage };
            },
        );
        if (result.ok) {
            onSuccess();
            return;
        }
        Object.entries(result.fieldErrors ?? {}).forEach(
            ([field, message], index) =>
                setError(
                    field as SightingField,
                    { message },
                    { shouldFocus: index === 0 },
                ),
        );
        if (result.message) setError('root', { message: result.message });
    });

    return (
        <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
                <Label htmlFor="sighting-cloud">Chmurka</Label>
                <Select
                    required
                    {...fieldProps('sighting-cloud', errors.cloudId?.message)}
                    {...register('cloudId')}
                >
                    <option value="">Wybierz chmurkę</option>
                    {clouds.map((cloud) => (
                        <option key={cloud.id} value={cloud.id}>
                            {cloud.name}
                        </option>
                    ))}
                </Select>
                <FieldError
                    id="sighting-cloud"
                    message={errors.cloudId?.message}
                />
            </div>

            <div className="flex flex-col gap-1">
                <Label htmlFor="sighting-date">Data</Label>
                <Input
                    type="date"
                    required
                    max={todayIsoDate()}
                    {...fieldProps('sighting-date', errors.spottedOn?.message)}
                    {...register('spottedOn')}
                />
                <FieldError
                    id="sighting-date"
                    message={errors.spottedOn?.message}
                />
            </div>

            <div className="flex flex-col gap-1">
                <Label htmlFor="sighting-place">Miejsce</Label>
                <Input
                    required
                    {...fieldProps('sighting-place', errors.place?.message)}
                    {...register('place')}
                />
                <FieldError
                    id="sighting-place"
                    message={errors.place?.message}
                />
            </div>

            <div className="flex flex-col gap-1">
                <Label htmlFor="sighting-note">Notatka (opcjonalnie)</Label>
                <Textarea
                    {...fieldProps('sighting-note', errors.note?.message)}
                    {...register('note')}
                />
                <FieldError id="sighting-note" message={errors.note?.message} />
            </div>

            {errors.root && (
                <p
                    role="alert"
                    className="rounded-2xl bg-error-container p-3 text-sm text-on-error-container"
                >
                    {errors.root.message}
                </p>
            )}

            <div className="flex flex-wrap justify-end gap-2">
                <DialogClose asChild>
                    <Button type="button" variant="outline">
                        Anuluj
                    </Button>
                </DialogClose>
                <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? 'Zapisywanie…' : 'Zapisz'}
                </Button>
            </div>
        </form>
    );
}

function fieldProps(id: string, error: string | undefined) {
    return {
        id,
        'aria-invalid': error ? true : undefined,
        'aria-describedby': error ? `${id}-error` : undefined,
    };
}

function FieldError({ id, message }: { id: string; message?: string }) {
    if (!message) return null;
    return (
        <p id={`${id}-error`} className="text-sm text-error">
            {message}
        </p>
    );
}
