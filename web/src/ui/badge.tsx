import { componentClasses } from '@bunny-ui/design-tokens';
import { Slot } from '@radix-ui/react-slot';
import { type VariantProps, cva } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { cn } from '../internal/cn';

const c = componentClasses.badge;

/** Governed compact status/metadata label. */
const badgeVariants = cva(
  [
    'inline-flex w-fit shrink-0 items-center justify-center whitespace-nowrap border font-medium',
    c.height,
    c.paddingX,
    c.gap,
    c.text,
    c.radius,
  ].join(' '),
  {
    variants: {
      variant: {
        default: 'border-transparent bg-primary text-primary-foreground',
        secondary: 'border-transparent bg-secondary text-secondary-foreground',
        destructive: 'border-transparent bg-destructive text-destructive-foreground',
        success: 'border-success bg-success-subtle text-success-subtle-foreground',
        warning: 'border-warning bg-warning-subtle text-warning-subtle-foreground',
        concern: 'border-concern bg-concern-subtle text-concern-subtle-foreground',
        info: 'border-info bg-info-subtle text-info-subtle-foreground',
        outline: 'border-border bg-background text-foreground',
      },
    },
    defaultVariants: { variant: 'default' },
  }
);

export interface BadgeProps
  extends Omit<ComponentProps<'span'>, 'style'>,
    VariantProps<typeof badgeVariants> {
  asChild?: boolean;
}

export function Badge({ className, variant, asChild = false, ref, ...props }: BadgeProps) {
  const Comp = asChild ? Slot : 'span';
  return (
    <Comp
      ref={ref}
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  );
}

export { badgeVariants };
