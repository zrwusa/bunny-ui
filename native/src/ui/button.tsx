import { componentClasses } from '@bunny-ui/design-tokens';
import * as Slot from '@rn-primitives/slot';
import { type VariantProps, cva } from 'class-variance-authority';
import { Children } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import { cn } from '../internal/cn';
import { Pressable, Text, View } from '../primitives';

const c = componentClasses.button;

/**
 * Visual contract for Button — native counterpart of `@bunny-ui/web`'s Button.
 *
 * Geometry pulled from `componentClasses.button`, the same map the web Button
 * reads. Because both platforms reference one source, scaling tokens (e.g.
 * raising `lg` from 48 → 56) is a one-line change that flows through both.
 *
 * Same state axis (default/hover/active/disabled) mapped to the same semantic
 * roles. RN only emits `active:` and `disabled:` at runtime; `web:hover:` is
 * expanded by NativeWind when the target is react-native-web so the same
 * component behaves correctly under Expo Web.
 *
 * Loading is a caller concern (set `disabled` while fetching, render spinner).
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

/**
 * Label variants — RN Text styling is separate from the Pressable's background,
 * so we can't rely on `active:` on the label. The label picks the foreground
 * role for each variant and stays consistent across states (the background
 * shift is what signals hover/active).
 */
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

export interface ButtonProps
  extends Omit<ComponentProps<typeof Pressable>, 'children' | 'style'>,
    VariantProps<typeof buttonVariants> {
  children?: ReactNode;
  asChild?: boolean;
  className?: string;
  fullWidth?: boolean;
}

function renderButtonChildren(children: ReactNode, labelClass: string) {
  const rendered: ReactNode[] = [];
  let textBuffer = '';

  const flushText = () => {
    if (!textBuffer) return;
    rendered.push(
      <Text key={`text-${rendered.length}`} className={labelClass}>
        {textBuffer}
      </Text>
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

export function Button({
  className,
  variant,
  size,
  fullWidth = false,
  asChild = false,
  children,
  ref,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot.Pressable : Pressable;
  const labelClass = cn(buttonLabelVariants({ variant, size }));
  const rendered = renderButtonChildren(children, labelClass);

  return (
    <Comp
      ref={ref as never}
      role="button"
      className={cn(buttonVariants({ variant, size }), fullWidth && 'w-full', className)}
      {...props}
    >
      <View className={cn('flex-row items-center justify-center', c.gap)}>{rendered}</View>
    </Comp>
  );
}

export { buttonVariants, buttonLabelVariants };
