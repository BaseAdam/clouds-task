import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

const dateFormat = new Intl.DateTimeFormat('pl-PL', {
    dateStyle: 'long',
    timeZone: 'UTC',
});

export function formatDate(isoDate: string) {
    return dateFormat.format(new Date(isoDate));
}
