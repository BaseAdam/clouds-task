import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

export const fieldClassName =
    'w-full rounded-2xl border-2 border-outline bg-surface-container px-3 text-sm text-on-surface placeholder:text-on-surface-variant disabled:opacity-50 aria-invalid:border-error';

export function Input({ className, ...props }: ComponentProps<'input'>) {
    return (
        <input className={cn(fieldClassName, 'h-10', className)} {...props} />
    );
}
