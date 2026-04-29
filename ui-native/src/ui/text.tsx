import { type VariantProps, cva } from 'class-variance-authority';
import * as React from 'react';
import type { TextProps as RNTextProps } from 'react-native';
import { cn } from '../internal/cn';
import { Text as PrimitiveText } from '../primitives';

const textDefaults = 'text-foreground text-sm leading-5 font-normal text-left';

export const textVariants = cva('', {
  variants: {
    size: {
      xs: 'text-xs leading-4',
      sm: 'text-sm leading-5',
      md: 'text-sm leading-5',
      lg: 'text-base leading-6',
      xl: 'text-lg leading-7',
      '2xl': 'text-2xl leading-8',
    },
    tone: {
      default: 'text-foreground',
      secondary: 'text-muted-foreground',
      muted: 'text-muted-foreground',
      primary: 'text-primary-accent',
      success: 'text-success',
      warning: 'text-warning-subtle-foreground',
      destructive: 'text-destructive',
      inverse: 'text-primary-foreground',
    },
    weight: {
      regular: 'font-normal',
      medium: 'font-medium',
      semibold: 'font-semibold',
      bold: 'font-bold',
    },
    align: {
      left: 'text-left',
      center: 'text-center',
      right: 'text-right',
    },
  },
});

export interface TextProps extends RNTextProps, VariantProps<typeof textVariants> {}

export const Text = React.forwardRef<React.ElementRef<typeof PrimitiveText>, TextProps>(
  ({ className, size, tone, weight, align, ...props }, _ref) => (
    <PrimitiveText
      className={cn(textDefaults, className, textVariants({ size, tone, weight, align }))}
      {...props}
    />
  )
);

Text.displayName = 'Text';
