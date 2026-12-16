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

// Today as YYYY-MM-DD in the local time zone, like a date input and the API;
// toISOString would switch days at UTC midnight.
export function todayIsoDate() {
    return new Date().toLocaleDateString('sv-SE');
}
