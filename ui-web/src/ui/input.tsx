import { componentClasses } from '@bunny-ui/design-tokens';
import { type VariantProps, cva } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { cn } from '../internal/cn';

const c = componentClasses.input;

/**
 * Input — the first governed form-control proof point.
 *
 * Geometry comes from `componentClasses.input`, which is verified against
 * `componentContracts.input`. Colour treatment stays semantic: the resting
 * border uses `border-input`, focus uses `ring-ring`, and invalid state uses
 * `destructive` so brands can later change form language centrally.
 */
const inputVariants = cva(
  [
    'flex w-full min-w-0 bg-background text-foreground font-body',
    'border border-input shadow-xs',
    c.radius,
    'placeholder:text-muted-foreground',
    'transition-colors duration-fast',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
    'aria-invalid:border-destructive aria-invalid:ring-destructive',
    'disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground disabled:opacity-100',
    'file:border-0 file:bg-transparent file:font-medium file:text-foreground',
  ].join(' '),
  {
    variants: {
      size: {
        sm: [c.height.sm, c.paddingX.sm, c.text.sm].join(' '),
        md: [c.height.md, c.paddingX.md, c.text.md].join(' '),
        lg: [c.height.lg, c.paddingX.lg, c.text.lg].join(' '),
      },
    },
    defaultVariants: { size: 'md' },
  }
);

export interface InputProps
  extends Omit<ComponentProps<'input'>, 'size'>,
    VariantProps<typeof inputVariants> {
  /** Convenience alias that sets `aria-invalid`. */
  invalid?: boolean;
}

export function Input({
  className,
  size,
  invalid,
  ref,
  'aria-invalid': ariaInvalid,
  ...props
}: InputProps) {
  const resolvedInvalid = invalid ?? ariaInvalid;
  return (
    <input
      ref={ref}
      data-slot="input"
      aria-invalid={resolvedInvalid || undefined}
      className={cn(inputVariants({ size }), className)}
      {...props}
    />
  );
}

export { inputVariants };
