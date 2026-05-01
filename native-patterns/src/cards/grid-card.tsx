import { Card, CardContent, Text, TouchableOpacity, View, cn } from '@bunny-ui/native';
import type React from 'react';
import type { ViewStyle } from 'react-native';
import type { PatternTextAllowedProps, PatternViewAllowedProps } from '../internal/props';

export type GridCardLayout = 'auto' | 'half';

const gridCardLayoutStyle: Record<GridCardLayout, ViewStyle | undefined> = {
  auto: undefined,
  half: { width: '48%' },
};

export interface GridCardProps {
  icon?: React.ReactNode;
  title?: React.ReactNode;
  description?: React.ReactNode;
  badge?: React.ReactNode;
  disabled?: boolean;
  onPress?: () => void;
  layout?: GridCardLayout;
  className?: string;
  children?: React.ReactNode;
  accessibilityLabel?: string;
  testID?: string;
}
export interface GridCardContentProps extends PatternViewAllowedProps {}
export interface GridCardIconProps extends PatternViewAllowedProps {}
export interface GridCardBadgeProps extends PatternViewAllowedProps {}
export interface GridCardTextProps extends PatternTextAllowedProps {}
export interface GridCardActionProps extends PatternViewAllowedProps {}

function GridCardRoot({
  icon,
  title,
  description,
  badge,
  disabled = false,
  onPress,
  layout = 'auto',
  className,
  children,
  accessibilityLabel,
  testID,
}: GridCardProps) {
  const hasComposedContent = icon != null || title != null || description != null || badge != null;

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      disabled={disabled}
      onPress={onPress}
      accessibilityLabel={accessibilityLabel}
      testID={testID}
      className={className}
      style={gridCardLayoutStyle[layout]}
    >
      <Card className={cn('overflow-hidden border-0', disabled && 'opacity-60')} size="sm">
        <GridCardContent>
          {hasComposedContent ? (
            <>
              {badge != null ? <GridCardBadge>{badge}</GridCardBadge> : null}
              {icon != null ? <GridCardIcon>{icon}</GridCardIcon> : null}
              {title != null ? <GridCardTitle>{title}</GridCardTitle> : null}
              {description != null ? (
                <GridCardDescription>{description}</GridCardDescription>
              ) : null}
            </>
          ) : null}
          {children}
        </GridCardContent>
      </Card>
    </TouchableOpacity>
  );
}
function GridCardContent({ className, ...props }: GridCardContentProps) {
  return (
    <CardContent
      className={cn('min-h-32 items-center justify-center gap-2 p-3', className)}
      {...props}
    />
  );
}
function GridCardIcon({ className, ...props }: GridCardIconProps) {
  return <View className={cn('min-h-12 items-center justify-center', className)} {...props} />;
}
function GridCardBadge({ className, ...props }: GridCardBadgeProps) {
  return <View className={cn('absolute right-3 top-3 z-10', className)} {...props} />;
}
function GridCardTitle({ className, ...props }: GridCardTextProps) {
  return <Text className={cn('text-center', className)} size="sm" weight="semibold" {...props} />;
}
function GridCardDescription({ className, ...props }: GridCardTextProps) {
  return <Text className={cn('text-center', className)} size="sm" tone="secondary" {...props} />;
}
function GridCardAction({ className, ...props }: GridCardActionProps) {
  return <View className={cn('mt-1', className)} {...props} />;
}

export const GridCard = Object.assign(GridCardRoot, {
  Content: GridCardContent,
  Icon: GridCardIcon,
  Badge: GridCardBadge,
  Title: GridCardTitle,
  Description: GridCardDescription,
  Action: GridCardAction,
});
