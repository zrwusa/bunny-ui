import { Badge, type BadgeProps, Card, Text, View } from '@bunny-ui/native';
import { cn } from '@bunny-ui/native';
import type React from 'react';
import type { PatternTextAllowedProps, PatternViewAllowedProps } from '../internal/props';

export interface MetricCardProps extends PatternViewAllowedProps {
  label?: React.ReactNode;
  value?: React.ReactNode;
  meta?: React.ReactNode;
  trend?: React.ReactNode;
}
export interface MetricCardHeaderProps extends PatternViewAllowedProps {}
export interface MetricCardTextProps extends PatternTextAllowedProps {}
export interface MetricCardTrendProps extends Omit<BadgeProps, 'style' | 'textProps'> {}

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
              {label != null ? <MetricCardLabel>{label}</MetricCardLabel> : <View />}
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
  return (
    <View className={cn('flex-row items-start justify-between gap-3', className)} {...props} />
  );
}
function MetricCardLabel({ className, ...props }: MetricCardTextProps) {
  return (
    <Text
      className={cn('font-body text-sm font-medium text-muted-foreground', className)}
      {...props}
    />
  );
}
function MetricCardValue({ className, ...props }: MetricCardTextProps) {
  return (
    <Text
      className={cn('font-heading text-3xl font-semibold text-card-foreground', className)}
      {...props}
    />
  );
}
function MetricCardMeta({ className, ...props }: MetricCardTextProps) {
  return <Text className={cn('font-body text-xs text-muted-foreground', className)} {...props} />;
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
