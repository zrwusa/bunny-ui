import { type VariantProps, cva } from 'class-variance-authority';
import * as React from 'react';
import type { ViewProps } from 'react-native';
import { cn } from '../internal/cn';
import { View } from '../primitives';
import { Text, type TextProps } from './text';

const alertVariants = cva('w-full rounded-2xl border px-4 py-3', {
  variants: {
    variant: {
      default: 'border-border bg-card',
      destructive: 'border-destructive bg-destructive',
      success: 'border-success bg-success-subtle',
      warning: 'border-warning bg-warning-subtle',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

const titleToneByVariant = {
  default: 'default',
  destructive: 'destructive',
  success: 'success',
  warning: 'warning',
} as const;

export interface AlertProps extends Omit<ViewProps, 'style'>, VariantProps<typeof alertVariants> {}
export interface AlertTitleProps
  extends Omit<TextProps, 'style'>,
    VariantProps<typeof alertVariants> {}
export interface AlertDescriptionProps
  extends Omit<TextProps, 'style'>,
    VariantProps<typeof alertVariants> {}

const AlertRoot = React.forwardRef<React.ElementRef<typeof View>, AlertProps>(
  ({ className, variant, ...props }, ref) => (
    <View
      ref={ref}
      data-slot="alert"
      accessibilityRole="alert"
      className={cn(alertVariants({ variant }), className)}
      {...props}
    />
  )
);
AlertRoot.displayName = 'Alert';

const AlertTitle = React.forwardRef<React.ElementRef<typeof Text>, AlertTitleProps>(
  ({ className, variant = 'default', weight = 'semibold', ...props }, ref) => {
    const resolvedVariant = variant ?? 'default';
    return (
      <Text
        ref={ref}
        data-slot="alert-title"
        className={cn('mb-1', className)}
        size="md"
        weight={weight}
        tone={titleToneByVariant[resolvedVariant]}
        {...props}
      />
    );
  }
);
AlertTitle.displayName = 'AlertTitle';

const AlertDescription = React.forwardRef<React.ElementRef<typeof Text>, AlertDescriptionProps>(
  ({ className, variant = 'default', tone, ...props }, ref) => {
    const resolvedVariant = variant ?? 'default';
    return (
      <Text
        ref={ref}
        data-slot="alert-description"
        className={className}
        size="sm"
        tone={
          tone ??
          (resolvedVariant === 'default' ? 'secondary' : titleToneByVariant[resolvedVariant])
        }
        {...props}
      />
    );
  }
);
AlertDescription.displayName = 'AlertDescription';

export const Alert = Object.assign(AlertRoot, {
  Title: AlertTitle,
  Description: AlertDescription,
});

export { AlertTitle, AlertDescription };
