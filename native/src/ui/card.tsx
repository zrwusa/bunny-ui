import { componentClasses } from '@bunny-ui/design-tokens';
import { type VariantProps, cva } from 'class-variance-authority';
import type { ReactNode } from 'react';
import type { TextProps, ViewProps } from 'react-native';
import { cn } from '../internal/cn';
import { Text, View } from '../primitives';

const c = componentClasses.card;
type CardViewProps = Omit<ViewProps, 'style'>;
type CardTextProps = Omit<TextProps, 'style'>;

/**
 * Card — native governed container/surface primitive.
 *
 * Mirrors the web Card API conceptually while rendering through React Native
 * primitives. Surface, foreground, border, radius, padding, and gaps stay in
 * the shared token/recipe stack.
 */
const cardVariants = cva(
  ['flex-col bg-card', c.border, 'border-border', c.shadow, c.radius, c.gap].join(' '),
  {
    variants: {
      size: {
        sm: c.padding.sm,
        md: c.padding.md,
        lg: c.padding.lg,
      },
    },
    defaultVariants: { size: 'md' },
  }
);

export interface CardRootProps extends CardViewProps, VariantProps<typeof cardVariants> {
  children?: ReactNode;
}
export interface CardHeaderProps extends CardViewProps {}
export interface CardTitleProps extends CardTextProps {}
export interface CardDescriptionProps extends CardTextProps {}
export interface CardContentProps extends CardViewProps {}
export interface CardFooterProps extends CardViewProps {}

function CardRoot({ className, size, ...props }: CardRootProps) {
  return <View data-slot="card" className={cn(cardVariants({ size }), className)} {...props} />;
}

function CardHeader({ className, ...props }: CardHeaderProps) {
  return (
    <View data-slot="card-header" className={cn('flex-col', c.headerGap, className)} {...props} />
  );
}

function CardTitle({ className, ...props }: CardTitleProps) {
  return (
    <Text
      data-slot="card-title"
      className={cn('font-heading font-semibold text-base text-foreground', className)}
      {...props}
    />
  );
}

function CardDescription({ className, ...props }: CardDescriptionProps) {
  return (
    <Text
      data-slot="card-description"
      className={cn('font-body text-sm text-muted-foreground', className)}
      {...props}
    />
  );
}

function CardContent({ className, ...props }: CardContentProps) {
  return <View data-slot="card-content" className={cn('flex-col', c.gap, className)} {...props} />;
}

function CardFooter({ className, ...props }: CardFooterProps) {
  return (
    <View
      data-slot="card-footer"
      className={cn('flex-row items-center', c.footerGap, className)}
      {...props}
    />
  );
}

export const Card = Object.assign(CardRoot, {
  Header: CardHeader,
  Title: CardTitle,
  Description: CardDescription,
  Content: CardContent,
  Footer: CardFooter,
});

export { cardVariants };
export { CardHeader, CardFooter, CardTitle, CardDescription, CardContent };
