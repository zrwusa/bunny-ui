import { componentClasses } from '@bunny-ui/design-tokens';
import { Slot } from '@radix-ui/react-slot';
import { type VariantProps, cva } from 'class-variance-authority';
import { Children } from 'react';
import type { ComponentProps, ReactNode } from 'react';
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
 * Button is the main primitive-package ergonomic exception: common control
 * adornments such as icon/loading can be passed as props, while the parts API
 * remains the source of truth for custom composition.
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

export type ButtonIconPlacement = 'start' | 'end';

export interface ButtonProps
  extends Omit<ComponentProps<'button'>, 'style'>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  icon?: ReactNode;
  iconPlacement?: ButtonIconPlacement;
  loading?: boolean;
  loadingLabel?: ReactNode;
  fullWidth?: boolean;
}

export interface ButtonIconProps extends Omit<ComponentProps<'span'>, 'style'> {}
export interface ButtonLabelProps extends Omit<ComponentProps<'span'>, 'style'> {}
export interface ButtonSpinnerProps extends Omit<ComponentProps<'span'>, 'style'> {}
export interface ButtonBadgeProps extends Omit<ComponentProps<'span'>, 'style'> {}

function isButtonPart(child: ReactNode) {
  return (
    typeof child === 'object' &&
    child != null &&
    'type' in child &&
    [ButtonIcon, ButtonLabel, ButtonSpinner, ButtonBadge].includes(child.type as never)
  );
}

function ButtonRoot({
  className,
  variant,
  size,
  asChild = false,
  icon,
  iconPlacement = 'start',
  loading = false,
  loadingLabel,
  fullWidth = false,
  disabled,
  children,
  ref,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : 'button';
  const childArray = Children.toArray(children);
  const hasCustomParts = childArray.some(isButtonPart);
  const showStartIcon = icon != null && iconPlacement === 'start' && !loading && !hasCustomParts;
  const showEndIcon = icon != null && iconPlacement === 'end' && !loading && !hasCustomParts;

  return (
    <Comp
      ref={ref}
      data-slot="button"
      aria-busy={loading || undefined}
      disabled={disabled || loading}
      className={cn(buttonVariants({ variant, size }), fullWidth && 'w-full', className)}
      {...props}
    >
      {showStartIcon ? <ButtonIcon>{icon}</ButtonIcon> : null}
      {loading && !hasCustomParts ? <ButtonSpinner>{loadingLabel ?? '…'}</ButtonSpinner> : null}
      {hasCustomParts ? children : children != null ? <ButtonLabel>{children}</ButtonLabel> : null}
      {showEndIcon ? <ButtonIcon>{icon}</ButtonIcon> : null}
    </Comp>
  );
}

function ButtonIcon({ className, ...props }: ButtonIconProps) {
  return (
    <span aria-hidden="true" className={cn('inline-flex items-center', className)} {...props} />
  );
}

function ButtonLabel({ className, ...props }: ButtonLabelProps) {
  return <span className={cn('inline-flex items-center', className)} {...props} />;
}

function ButtonSpinner({ className, ...props }: ButtonSpinnerProps) {
  return (
    <span
      role="status"
      aria-live="polite"
      className={cn('inline-flex items-center', className)}
      {...props}
    />
  );
}

function ButtonBadge({ className, ...props }: ButtonBadgeProps) {
  return <span className={cn('inline-flex items-center', className)} {...props} />;
}

export const Button = Object.assign(ButtonRoot, {
  Icon: ButtonIcon,
  Label: ButtonLabel,
  Spinner: ButtonSpinner,
  Badge: ButtonBadge,
});

export { buttonVariants };
