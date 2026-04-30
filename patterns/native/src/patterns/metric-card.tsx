import { Badge, type BadgeProps, Card, Text, View } from '@bunny-ui/ui-native';
import { cn } from '@bunny-ui/ui-native';
import type { ReactNode } from 'react';
import type { TextProps, ViewProps } from 'react-native';

type PatternTextAllowedProps = Pick<
  TextProps,
  'accessibilityLabel' | 'accessible' | 'ellipsizeMode' | 'numberOfLines' | 'testID'
>;

export interface MetricCardProps extends ViewProps {}
export interface MetricCardTextProps extends PatternTextAllowedProps {
  children?: ReactNode;
  className?: string;
}
export interface MetricCardTrendProps extends BadgeProps {}

function Root({ className, ...props }: MetricCardProps) {
  return <Card className={cn('gap-3', className)} {...props} />;
}
function Header({ className, ...props }: ViewProps) {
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
