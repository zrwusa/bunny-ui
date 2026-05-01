import { componentClasses } from '@bunny-ui/design-tokens';
import * as Slot from '@rn-primitives/slot';
import { type VariantProps, cva } from 'class-variance-authority';
import { Children } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import type { TextProps, ViewProps } from 'react-native';
import { cn } from '../internal/cn';
import { Pressable, Text, View } from '../primitives';

const c = componentClasses.button;

/**
 * Visual contract for Button — native counterpart of `@bunny-ui/web`'s Button.
 *
 * Button is the main primitive-package ergonomic exception: common control
 * adornments such as icon/loading can be passed as props, while the parts API
 * remains the source of truth for custom composition.
 */
const buttonVariants = cva(
  [
    'flex-row items-center justify-center shrink-0',
    c.gap,
    c.radius,
    'web:transition-colors web:duration-fast',
    'web:focus-visible:outline-none web:focus-visible:ring-2 web:focus-visible:ring-ring web:focus-visible:ring-offset-2 web:focus-visible:ring-offset-background',
  ].join(' '),
  {
    variants: {
      variant: {
        default: [
          'bg-primary',
          'web:hover:bg-primary-hover',
          'active:bg-primary-active',
          'disabled:bg-primary-disabled',
        ].join(' '),
        destructive: [
          'bg-destructive',
          'web:hover:bg-destructive-hover',
          'active:bg-destructive-active',
          'disabled:bg-destructive-disabled',
        ].join(' '),
        outline: [
          'border border-input bg-transparent',
          'web:hover:bg-accent-hover',
          'active:bg-accent-active',
          'disabled:border-border disabled:bg-transparent',
        ].join(' '),
        secondary: [
          'bg-secondary',
          'web:hover:bg-secondary-hover',
          'active:bg-secondary-active',
          'disabled:bg-secondary-disabled',
        ].join(' '),
        ghost: [
          'bg-transparent',
          'web:hover:bg-accent-hover',
          'active:bg-accent-active',
          'disabled:bg-transparent',
        ].join(' '),
        inverseGhost: [
          'bg-transparent',
          'web:hover:bg-brand-chrome-foreground/10',
          'active:bg-brand-chrome-foreground/15',
          'disabled:bg-transparent',
        ].join(' '),
        link: 'bg-transparent',
      },
      size: {
        sm: [c.height.sm, c.paddingX.sm].join(' '),
        md: [c.height.md, c.paddingX.md].join(' '),
        lg: [c.height.lg, c.paddingX.lg].join(' '),
        icon: c.iconButton,
      },
    },
    defaultVariants: { variant: 'default', size: 'md' },
  }
);

const buttonLabelVariants = cva('font-medium font-body', {
  variants: {
    variant: {
      default: 'text-primary-foreground',
      destructive: 'text-destructive-foreground',
      outline: 'text-foreground',
      secondary: 'text-secondary-foreground',
      ghost: 'text-foreground',
      inverseGhost: 'text-brand-chrome-foreground',
      link: 'text-primary-accent underline',
    },
    size: {
      sm: c.text.sm,
      md: c.text.md,
      lg: c.text.lg,
      icon: c.text.md,
    },
  },
  defaultVariants: { variant: 'default', size: 'md' },
});

export type ButtonIconPlacement = 'start' | 'end';

export interface ButtonProps
  extends Omit<ComponentProps<typeof Pressable>, 'children' | 'style'>,
    VariantProps<typeof buttonVariants> {
  children?: ReactNode;
  asChild?: boolean;
  className?: string;
  fullWidth?: boolean;
  icon?: ReactNode;
  iconPlacement?: ButtonIconPlacement;
  loading?: boolean;
  loadingLabel?: ReactNode;
}

export interface ButtonIconProps extends Omit<ViewProps, 'style'> {
  className?: string;
}
export interface ButtonLabelProps extends Omit<TextProps, 'style'> {
  className?: string;
}
export interface ButtonSpinnerProps extends Omit<TextProps, 'style'> {
  className?: string;
}
export interface ButtonBadgeProps extends Omit<ViewProps, 'style'> {
  className?: string;
}

function isButtonPart(child: ReactNode) {
  return (
    typeof child === 'object' &&
    child != null &&
    'type' in child &&
    [ButtonIcon, ButtonLabel, ButtonSpinner, ButtonBadge].includes(child.type as never)
  );
}

function renderButtonChildren(children: ReactNode, labelClass: string) {
  const rendered: ReactNode[] = [];
  let textBuffer = '';

  const flushText = () => {
    if (!textBuffer) return;
    rendered.push(
      <ButtonLabel key={`text-${rendered.length}`} className={labelClass}>
        {textBuffer}
      </ButtonLabel>
    );
    textBuffer = '';
  };

  Children.toArray(children).forEach((child) => {
    if (typeof child === 'string' || typeof child === 'number') {
      textBuffer += child;
      return;
    }

    flushText();
    rendered.push(child);
  });

  flushText();
  return rendered;
}

function ButtonRoot({
  className,
  variant,
  size,
  fullWidth = false,
  asChild = false,
  icon,
  iconPlacement = 'start',
  loading = false,
  loadingLabel,
  disabled,
  children,
  ref,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot.Pressable : Pressable;
  const labelClass = cn(buttonLabelVariants({ variant, size }));
  const childArray = Children.toArray(children);
  const hasCustomParts = childArray.some(isButtonPart);
  const rendered = hasCustomParts ? childArray : renderButtonChildren(children, labelClass);
  const showStartIcon = icon != null && iconPlacement === 'start' && !loading && !hasCustomParts;
  const showEndIcon = icon != null && iconPlacement === 'end' && !loading && !hasCustomParts;

  return (
    <Comp
      ref={ref as never}
      role="button"
      accessibilityState={{ disabled: Boolean(disabled || loading), busy: loading }}
      disabled={disabled || loading}
      className={cn(buttonVariants({ variant, size }), fullWidth && 'w-full', className)}
      {...props}
    >
      <View className={cn('flex-row items-center justify-center', c.gap)}>
        {showStartIcon ? <ButtonIcon>{icon}</ButtonIcon> : null}
        {loading && !hasCustomParts ? (
          <ButtonSpinner className={labelClass}>{loadingLabel ?? '…'}</ButtonSpinner>
        ) : null}
        {rendered}
        {showEndIcon ? <ButtonIcon>{icon}</ButtonIcon> : null}
      </View>
    </Comp>
  );
}

function ButtonIcon({ className, ...props }: ButtonIconProps) {
  return (
    <View
      accessibilityElementsHidden
      className={cn('items-center justify-center', className)}
      {...props}
    />
  );
}

function ButtonLabel({ className, ...props }: ButtonLabelProps) {
  return <Text className={className} {...props} />;
}

function ButtonSpinner({ className, ...props }: ButtonSpinnerProps) {
  return <Text accessibilityLiveRegion="polite" className={className} {...props} />;
}

function ButtonBadge({ className, ...props }: ButtonBadgeProps) {
  return <View className={cn('items-center justify-center', className)} {...props} />;
}

export const Button = Object.assign(ButtonRoot, {
  Icon: ButtonIcon,
  Label: ButtonLabel,
  Spinner: ButtonSpinner,
  Badge: ButtonBadge,
});

export { buttonVariants, buttonLabelVariants };
