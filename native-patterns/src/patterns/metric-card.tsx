import { Badge, type BadgeProps, Card, Text, View } from '@bunny-ui/native';
import { cn } from '@bunny-ui/native';
import type { PatternTextAllowedProps, PatternViewAllowedProps } from '../internal/props';

export interface MetricCardProps extends PatternViewAllowedProps {}
export interface MetricCardTextProps extends PatternTextAllowedProps {}
export interface MetricCardTrendProps extends Omit<BadgeProps, 'style' | 'textProps'> {}

function Root({ className, ...props }: MetricCardProps) {
  return <Card className={cn('gap-3', className)} {...props} />;
}
function Header({ className, ...props }: PatternViewAllowedProps) {
  return (
    <View className={cn('flex-row items-start justify-between gap-3', className)} {...props} />
  );
}
function Label({ className, ...props }: MetricCardTextProps) {
  return (
    <Text
      className={cn('font-body text-sm font-medium text-muted-foreground', className)}
      {...props}
    />
  );
}
function Value({ className, ...props }: MetricCardTextProps) {
  return (
    <Text
      className={cn('font-heading text-3xl font-semibold text-card-foreground', className)}
      {...props}
    />
  );
}
function Meta({ className, ...props }: MetricCardTextProps) {
  return <Text className={cn('font-body text-xs text-muted-foreground', className)} {...props} />;
}
function Trend({ variant = 'secondary', ...props }: MetricCardTrendProps) {
  return <Badge variant={variant} {...props} />;
}

export const MetricCard = Object.assign(Root, { Header, Label, Value, Meta, Trend });
