import { Badge, type BadgeProps, Card, Div, P, Span } from '@bunny-ui/web';
import { cn } from '@bunny-ui/web';
import type { ReactNode } from 'react';
import type { PatternElementAllowedProps } from '../internal/props';

export interface SummaryCardProps extends PatternElementAllowedProps {}
export interface SummaryCardHeaderProps extends PatternElementAllowedProps {}
export interface SummaryCardTitleProps extends PatternElementAllowedProps {}
export interface SummaryCardDescriptionProps extends PatternElementAllowedProps {}
export interface SummaryCardSectionProps extends PatternElementAllowedProps {}
export interface SummaryCardTagProps extends Omit<BadgeProps, 'style'> {}

function Root({ className, ...props }: SummaryCardProps) {
  return <Card className={cn('gap-4', className)} {...props} />;
}
function Header({ className, ...props }: SummaryCardHeaderProps) {
  return <Div className={cn('flex flex-col gap-2', className)} {...props} />;
}
function Title({ className, ...props }: SummaryCardTitleProps) {
  return (
    <Span
      className={cn('font-heading text-base font-semibold text-card-foreground', className)}
      {...props}
    />
  );
}
function Description({ className, ...props }: SummaryCardDescriptionProps) {
  return <P className={cn('text-sm text-muted-foreground', className)} {...props} />;
}
function Section({ className, ...props }: SummaryCardSectionProps) {
  return <Div className={cn('flex flex-col gap-2', className)} {...props} />;
}
function Tags({ className, ...props }: PatternElementAllowedProps) {
  return <Div className={cn('flex flex-wrap gap-2', className)} {...props} />;
}
function Tag({ variant = 'secondary', ...props }: SummaryCardTagProps) {
  return <Badge variant={variant} {...props} />;
}
function Meta({
  className,
  children,
  ...props
}: PatternElementAllowedProps & { children?: ReactNode }) {
  return (
    <Span className={cn('text-xs text-muted-foreground', className)} {...props}>
      {children}
    </Span>
  );
}

export const SummaryCard = Object.assign(Root, {
  Header,
  Title,
  Description,
  Section,
  Tags,
  Tag,
  Meta,
});
