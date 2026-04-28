import { componentClasses } from '@bunny-ui/design-tokens';
import { type VariantProps, cva } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { cn } from '../internal/cn';

const c = componentClasses.textarea;

/**
 * Textarea — governed multiline form control.
 *
 * Uses the same semantic colour treatment as Input while keeping multiline
 * density and resizing concerns in a dedicated recipe.
 */
const textareaVariants = cva(
  [
    'flex w-full min-w-0 resize-y bg-background text-foreground font-body',
    'border border-input shadow-xs',
    c.radius,
    'placeholder:text-muted-foreground',
    'transition-colors duration-fast',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
    'aria-invalid:border-destructive aria-invalid:ring-destructive',
    'disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground disabled:opacity-100',
  ].join(' '),
  {
    variants: {
      size: {
        sm: [c.minHeight.sm, c.paddingX.sm, c.paddingY.sm, c.text.sm].join(' '),
        md: [c.minHeight.md, c.paddingX.md, c.paddingY.md, c.text.md].join(' '),
        lg: [c.minHeight.lg, c.paddingX.lg, c.paddingY.lg, c.text.lg].join(' '),
      },
    },
    defaultVariants: { size: 'md' },
  }
);

export interface TextareaProps
  extends Omit<ComponentProps<'textarea'>, 'size'>,
    VariantProps<typeof textareaVariants> {
  /** Convenience alias that sets `aria-invalid`. */
  invalid?: boolean;
}

export function Textarea({
  className,
  size,
  invalid,
  ref,
  'aria-invalid': ariaInvalid,
  ...props
}: TextareaProps) {
  const resolvedInvalid = invalid ?? ariaInvalid;
  return (
    <textarea
      ref={ref}
      data-slot="textarea"
      aria-invalid={resolvedInvalid || undefined}
      className={cn(textareaVariants({ size }), className)}
      {...props}
    />
  );
}

export { textareaVariants };
