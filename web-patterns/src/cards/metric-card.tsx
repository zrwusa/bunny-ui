import { Badge, type BadgeProps, Card, Div, Span } from '@bunny-ui/web';
import { cn } from '@bunny-ui/web';
import type { ReactNode } from 'react';
import type { PatternElementAllowedProps } from '../internal/props';

export interface MetricCardProps extends PatternElementAllowedProps {
  label?: ReactNode;
  value?: ReactNode;
  meta?: ReactNode;
  trend?: ReactNode;
}
export interface MetricCardHeaderProps extends PatternElementAllowedProps {}
export interface MetricCardLabelProps extends PatternElementAllowedProps {}
export interface MetricCardValueProps extends PatternElementAllowedProps {}
export interface MetricCardMetaProps extends PatternElementAllowedProps {}
export interface MetricCardTrendProps extends Omit<BadgeProps, 'style'> {}

function MetricCardRoot({
  label,
  value,
  meta,
  trend,
  children,
  className,
  ...props
}: MetricCardProps) {
  const hasComposedContent = label != null || value != null || meta != null || trend != null;

  return (
    <Card className={cn('gap-3', className)} {...props}>
      {hasComposedContent ? (
        <>
          {label != null || trend != null ? (
            <MetricCardHeader>
              {label != null ? <MetricCardLabel>{label}</MetricCardLabel> : <Span />}
              {trend != null ? <MetricCardTrend>{trend}</MetricCardTrend> : null}
            </MetricCardHeader>
          ) : null}
          {value != null ? <MetricCardValue>{value}</MetricCardValue> : null}
          {meta != null ? <MetricCardMeta>{meta}</MetricCardMeta> : null}
          {children}
        </>
      ) : (
        children
      )}
    </Card>
  );
}
function MetricCardHeader({ className, ...props }: MetricCardHeaderProps) {
  return <Div className={cn('flex items-start justify-between gap-3', className)} {...props} />;
}
function MetricCardLabel({ className, ...props }: MetricCardLabelProps) {
  return <Span className={cn('text-sm font-medium text-muted-foreground', className)} {...props} />;
}
function MetricCardValue({ className, ...props }: MetricCardValueProps) {
  return (
    <Span
      className={cn('font-heading text-3xl font-semibold text-card-foreground', className)}
      {...props}
    />
  );
}
function MetricCardMeta({ className, ...props }: MetricCardMetaProps) {
  return <Span className={cn('text-xs text-muted-foreground', className)} {...props} />;
}
function MetricCardTrend({ variant = 'secondary', ...props }: MetricCardTrendProps) {
  return <Badge variant={variant} {...props} />;
}

export const MetricCard = Object.assign(MetricCardRoot, {
  Header: MetricCardHeader,
  Label: MetricCardLabel,
  Value: MetricCardValue,
  Meta: MetricCardMeta,
  Trend: MetricCardTrend,
});
