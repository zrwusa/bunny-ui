import { componentRecipes } from '@bunny-ui/design-tokens';
import { Text, TouchableOpacity, View, cn } from '@bunny-ui/native';
import type React from 'react';
import type { PatternTextAllowedProps, PatternViewAllowedProps } from '../internal/props';
const { floatingActionButton } = componentRecipes;

export type FloatingActionButtonPlacement = keyof typeof floatingActionButton.placement;

export interface FloatingActionButtonProps {
  icon?: React.ReactNode;
  label?: React.ReactNode;
  badge?: React.ReactNode;
  loading?: boolean;
  loadingLabel?: React.ReactNode;
  onPress: () => void;
  visible?: boolean;
  placement?: FloatingActionButtonPlacement;
  className?: string;
  children?: React.ReactNode;
  accessibilityLabel?: string;
  testID?: string;
}
export interface FloatingActionButtonIconProps extends PatternViewAllowedProps {}
export interface FloatingActionButtonLabelProps extends PatternTextAllowedProps {}
export interface FloatingActionButtonBadgeProps extends PatternViewAllowedProps {}
export interface FloatingActionButtonSpinnerProps extends PatternTextAllowedProps {}

function FloatingActionButtonRoot({
  icon = '↑',
  label,
  badge,
  loading = false,
  loadingLabel,
  onPress,
  visible = true,
  placement = 'bottom-end',
  className,
  children,
  accessibilityLabel,
  testID,
}: FloatingActionButtonProps) {
  if (!visible) return null;

  const hasCustomParts = children != null;

  return (
    <TouchableOpacity
      className={cn(
        floatingActionButton.placement[placement],
        floatingActionButton.size,
        'items-center justify-center',
        floatingActionButton.radius,
        floatingActionButton.border,
        floatingActionButton.surface,
        floatingActionButton.shadow,
        className
      )}
      onPress={onPress}
      activeOpacity={0.85}
      accessibilityLabel={accessibilityLabel}
      testID={testID}
    >
      {hasCustomParts ? (
        children
      ) : (
        <>
          {badge != null ? <FloatingActionButtonBadge>{badge}</FloatingActionButtonBadge> : null}
          {loading ? (
            <FloatingActionButtonSpinner>{loadingLabel ?? '…'}</FloatingActionButtonSpinner>
          ) : (
            <FloatingActionButtonIcon>
              {typeof icon === 'string' ? (
                <Text size="xl" weight="bold" tone="inverse">
                  {icon}
                </Text>
              ) : (
                icon
              )}
            </FloatingActionButtonIcon>
          )}
          {label != null ? <FloatingActionButtonLabel>{label}</FloatingActionButtonLabel> : null}
        </>
      )}
    </TouchableOpacity>
  );
}
function FloatingActionButtonIcon({ className, ...props }: FloatingActionButtonIconProps) {
  return <View className={cn('items-center justify-center', className)} {...props} />;
}
function FloatingActionButtonLabel({ className, ...props }: FloatingActionButtonLabelProps) {
  return <Text className={cn('text-xs text-brand-chrome-foreground', className)} {...props} />;
}
function FloatingActionButtonBadge({ className, ...props }: FloatingActionButtonBadgeProps) {
  return <View className={cn('absolute -right-1 -top-1', className)} {...props} />;
}
function FloatingActionButtonSpinner({ className, ...props }: FloatingActionButtonSpinnerProps) {
  return <Text className={cn('text-brand-chrome-foreground', className)} {...props} />;
}

export const FloatingActionButton = Object.assign(FloatingActionButtonRoot, {
  Icon: FloatingActionButtonIcon,
  Label: FloatingActionButtonLabel,
  Badge: FloatingActionButtonBadge,
  Spinner: FloatingActionButtonSpinner,
});
