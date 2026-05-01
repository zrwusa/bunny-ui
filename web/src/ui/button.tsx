import { componentClasses } from '@bunny-ui/design-tokens';
import { Slot } from '@radix-ui/react-slot';
import { type VariantProps, cva } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { cn } from '../internal/cn';

const c = componentClasses.button;

/**
 * Visual contract for Button.
 *
 * Geometry (height, paddingX, gap, radius, text size) is sourced from
 * `componentClasses.button` — not hand-typed here. The contract layer
 * (`@bunny-ui/design-tokens` → `componentContracts.button`) holds the px
 * values; the class layer holds the Tailwind realisation; the verifier
 * proves they agree. Editing geometry in this file is impossible: the
 * variants below only reference object fields.
 *
 * Color state axis stays explicit: hover → `-hover` token, active →
 * `-active`, disabled → `-disabled`. Opacity tricks are banned here —
 * they hide brand intent and give inconsistent contrast across the
 * brand × mode matrix.
 *
 * Focus is handled by the shared `ring` token (one color for all variants).
 * Loading is a component concern (caller sets `disabled` + renders spinner).
 */
const buttonVariants = cva(
  [
    'inline-flex items-center justify-center shrink-0',
    c.gap,
    'whitespace-nowrap',
    c.radius,
    'font-medium font-body',
    'transition-colors duration-fast',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
    'disabled:pointer-events-none',
    // Inline-icon styling: pointer-events + shrink stay literal here (no contract
    // value to govern), but the *size* comes from the governed `iconChild` class.
    '[&_svg]:pointer-events-none [&_svg]:shrink-0',
    c.iconChild,
  ].join(' '),
  {
    variants: {
      variant: {
        default: [
          'bg-primary text-primary-foreground',
          'hover:bg-primary-hover active:bg-primary-active',
          'disabled:bg-primary-disabled disabled:text-primary-foreground',
        ].join(' '),
        destructive: [
          'bg-destructive text-destructive-foreground',
          'hover:bg-destructive-hover active:bg-destructive-active',
          'disabled:bg-destructive-disabled disabled:text-destructive-foreground',
        ].join(' '),
        outline: [
          'border border-input bg-transparent text-foreground',
          'hover:bg-accent-hover hover:text-accent-foreground',
          'active:bg-accent-active',
          'disabled:bg-transparent disabled:text-muted-foreground disabled:border-border',
        ].join(' '),
        secondary: [
          'bg-secondary text-secondary-foreground',
          'hover:bg-secondary-hover active:bg-secondary-active',
          'disabled:bg-secondary-disabled disabled:text-muted-foreground',
        ].join(' '),
        ghost: [
          'bg-transparent text-foreground',
          'hover:bg-accent-hover hover:text-accent-foreground',
          'active:bg-accent-active',
          'disabled:bg-transparent disabled:text-muted-foreground',
        ].join(' '),
        inverseGhost: [
          'bg-transparent text-brand-chrome-foreground',
          'hover:bg-brand-chrome-foreground/10 hover:text-brand-chrome-foreground',
          'active:bg-brand-chrome-foreground/15',
          'disabled:bg-transparent disabled:text-brand-chrome-foreground/40',
        ].join(' '),
        link: [
          'bg-transparent text-primary-accent underline-offset-4',
          'hover:underline hover:text-primary-accent',
          'active:text-primary-accent',
          'disabled:text-muted-foreground disabled:no-underline',
        ].join(' '),
      },
      size: {
        sm: [c.height.sm, c.paddingX.sm, c.text.sm].join(' '),
        md: [c.height.md, c.paddingX.md, c.text.md].join(' '),
        lg: [c.height.lg, c.paddingX.lg, c.text.lg].join(' '),
        icon: c.iconButton,
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
    },
  }
);

export interface ButtonProps
  extends Omit<ComponentProps<'button'>, 'style'>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export function Button({ className, variant, size, asChild = false, ref, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : 'button';
  return (
    <Comp
      ref={ref}
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { buttonVariants };
