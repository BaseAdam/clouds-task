import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
    'inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-bold whitespace-nowrap transition-colors disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0',
    {
        variants: {
            variant: {
                primary: 'bg-primary text-on-primary hover:bg-primary-hover',
                outline:
                    'border-2 border-outline-variant bg-surface-container text-on-surface hover:border-outline hover:bg-surface-container-hover',
                ghost: 'text-on-surface hover:bg-surface-container-hover',
            },
            size: {
                sm: 'h-8 px-3 text-sm',
                md: 'h-10 px-5 text-sm',
                icon: 'size-10',
            },
        },
        defaultVariants: { variant: 'primary', size: 'md' },
    },
);

type ButtonProps = ComponentProps<'button'> &
    VariantProps<typeof buttonVariants> & { asChild?: boolean };

export function Button({
    className,
    variant,
    size,
    asChild = false,
    ...props
}: ButtonProps) {
    const Component = asChild ? Slot : 'button';
    return (
        <Component
            className={cn(buttonVariants({ variant, size }), className)}
            {...props}
        />
    );
}
