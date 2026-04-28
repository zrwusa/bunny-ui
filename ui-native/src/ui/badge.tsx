import { componentClasses } from '@bunny-ui/design-tokens';
import { type VariantProps, cva } from 'class-variance-authority';
import type { ReactNode } from 'react';
import { Text, type TextProps, View, type ViewProps } from 'react-native';
import { cn } from '../internal/cn';

const c = componentClasses.badge;

const badgeVariants = cva(
  [
    'flex-row w-fit shrink-0 items-center justify-center border',
    c.height,
    c.paddingX,
    c.gap,
    c.radius,
  ].join(' '),
  {
    variants: {
      variant: {
        default: 'border-transparent bg-primary',
        secondary: 'border-transparent bg-secondary',
        destructive: 'border-transparent bg-destructive',
        outline: 'border-border bg-background',
      },
    },
    defaultVariants: { variant: 'default' },
  }
);

const badgeTextVariants = cva(['font-body font-medium', c.text].join(' '), {
  variants: {
    variant: {
      default: 'text-primary-foreground',
      secondary: 'text-secondary-foreground',
      destructive: 'text-destructive-foreground',
      outline: 'text-foreground',
    },
  },
  defaultVariants: { variant: 'default' },
});

export interface BadgeProps extends ViewProps, VariantProps<typeof badgeVariants> {
  children?: ReactNode;
  textClassName?: string;
  textProps?: TextProps;
}

export function Badge({
  className,
  textClassName,
  textProps,
  variant,
  children,
  ...props
}: BadgeProps) {
  return (
    <View className={cn(badgeVariants({ variant }), className)} {...props}>
      {typeof children === 'string' ? (
        <Text className={cn(badgeTextVariants({ variant }), textClassName)} {...textProps}>
          {children}
        </Text>
      ) : (
        children
      )}
    </View>
  );
}

export { badgeVariants, badgeTextVariants };
