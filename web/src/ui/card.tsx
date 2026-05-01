import { componentClasses } from '@bunny-ui/design-tokens';
import { type VariantProps, cva } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { cn } from '../internal/cn';

const c = componentClasses.card;
type CardDivProps = Omit<ComponentProps<'div'>, 'style'>;
type CardHeadingProps = Omit<ComponentProps<'h3'>, 'style'>;
type CardParagraphProps = Omit<ComponentProps<'p'>, 'style'>;

/**
 * Card — governed container/surface primitive for product composition.
 *
 * Apps should use this instead of repeating `rounded-* border bg-card p-*`
 * locally. The recipe owns padding, radius, and section gaps; semantic tokens
 * own surface, foreground, and border roles.
 */
const cardVariants = cva(
  [
    'flex flex-col border-border bg-card text-card-foreground',
    c.border,
    c.shadow,
    c.radius,
    c.gap,
  ].join(' '),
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

export interface CardRootProps extends CardDivProps, VariantProps<typeof cardVariants> {}
export interface CardHeaderProps extends CardDivProps {}
export interface CardTitleProps extends CardHeadingProps {}
export interface CardDescriptionProps extends CardParagraphProps {}
export interface CardContentProps extends CardDivProps {}
export interface CardFooterProps extends CardDivProps {}

function CardRoot({ className, size, ref, ...props }: CardRootProps) {
  return (
    <div ref={ref} data-slot="card" className={cn(cardVariants({ size }), className)} {...props} />
  );
}

function CardHeader({ className, ref, ...props }: CardHeaderProps) {
  return (
    <div
      ref={ref}
      data-slot="card-header"
      className={cn('flex flex-col', c.headerGap, className)}
      {...props}
    />
  );
}

function CardTitle({ className, ref, ...props }: CardTitleProps) {
  return (
    <h3
      ref={ref}
      data-slot="card-title"
      className={cn('font-heading font-semibold leading-none text-foreground', className)}
      {...props}
    />
  );
}

function CardDescription({ className, ref, ...props }: CardDescriptionProps) {
  return (
    <p
      ref={ref}
      data-slot="card-description"
      className={cn('font-body text-sm text-muted-foreground', className)}
      {...props}
    />
  );
}

function CardContent({ className, ref, ...props }: CardContentProps) {
  return (
    <div
      ref={ref}
      data-slot="card-content"
      className={cn('flex flex-col', c.gap, className)}
      {...props}
    />
  );
}

function CardFooter({ className, ref, ...props }: CardFooterProps) {
  return (
    <div
      ref={ref}
      data-slot="card-footer"
      className={cn('flex items-center', c.footerGap, className)}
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
