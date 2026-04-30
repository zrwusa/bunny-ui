import { Badge, type BadgeProps, Card, Text, View } from '@bunny-ui/ui-native';
import { cn } from '@bunny-ui/ui-native';
import type { ReactNode } from 'react';
import type { TextProps, ViewProps } from 'react-native';

type SummaryCardTextAllowedProps = Pick<
  TextProps,
  'accessibilityLabel' | 'accessible' | 'ellipsizeMode' | 'numberOfLines' | 'testID'
>;

export interface SummaryCardProps extends ViewProps {}
export interface SummaryCardTextProps extends SummaryCardTextAllowedProps {
  children?: ReactNode;
  className?: string;
}
export interface SummaryCardTagProps extends BadgeProps {}

function Root({ className, ...props }: SummaryCardProps) {
  return <Card className={cn('gap-4', className)} {...props} />;
}
function Header({ className, ...props }: ViewProps) {
  return <View className={cn('gap-2', className)} {...props} />;
}
function Title({ className, ...props }: SummaryCardTextProps) {
  return (
    <Text
      className={cn('font-heading text-base font-semibold text-card-foreground', className)}
      {...props}
    />
  );
}
function Description({ className, ...props }: SummaryCardTextProps) {
  return <Text className={cn('font-body text-sm text-muted-foreground', className)} {...props} />;
}
function Section({ className, ...props }: ViewProps) {
  return <View className={cn('gap-2', className)} {...props} />;
}
function Tags({ className, ...props }: ViewProps) {
  return <View className={cn('flex-row flex-wrap gap-2', className)} {...props} />;
}
function Tag({ variant = 'secondary', ...props }: SummaryCardTagProps) {
  return <Badge variant={variant} {...props} />;
}
function Meta({ className, ...props }: SummaryCardTextProps) {
  return <Text className={cn('font-body text-xs text-muted-foreground', className)} {...props} />;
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
