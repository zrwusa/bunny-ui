import { Badge, type BadgeProps, Card, Div, Span } from '@bunny-ui/web';
import { cn } from '@bunny-ui/web';
import type { PatternElementAllowedProps } from '../internal/props';

export interface MetricCardProps extends PatternElementAllowedProps {}
export interface MetricCardLabelProps extends PatternElementAllowedProps {}
export interface MetricCardValueProps extends PatternElementAllowedProps {}
export interface MetricCardMetaProps extends PatternElementAllowedProps {}
export interface MetricCardTrendProps extends Omit<BadgeProps, 'style'> {}

function Root({ className, ...props }: MetricCardProps) {
  return <Card className={cn('gap-3', className)} {...props} />;
}
function Header({ className, ...props }: PatternElementAllowedProps) {
  return <Div className={cn('flex items-start justify-between gap-3', className)} {...props} />;
}
function Label({ className, ...props }: MetricCardLabelProps) {
  return <Span className={cn('text-sm font-medium text-muted-foreground', className)} {...props} />;
}
function Value({ className, ...props }: MetricCardValueProps) {
  return (
    <Span
      className={cn('font-heading text-3xl font-semibold text-card-foreground', className)}
      {...props}
    />
  );
}
function Meta({ className, ...props }: MetricCardMetaProps) {
  return <Span className={cn('text-xs text-muted-foreground', className)} {...props} />;
}
function Trend({ variant = 'secondary', ...props }: MetricCardTrendProps) {
  return <Badge variant={variant} {...props} />;
}

export const MetricCard = Object.assign(Root, { Header, Label, Value, Meta, Trend });
