import { componentRecipes } from '@bunny-ui/design-tokens';
import { Text, TouchableOpacity, cn } from '@bunny-ui/native';
import type React from 'react';
import type { StyleProp, ViewStyle } from 'react-native';

const { floatingActionButton } = componentRecipes;

export type FloatingActionButtonPlacement = keyof typeof floatingActionButton.placement;

export interface FloatingActionButtonProps {
  icon?: React.ReactNode;
  onPress: () => void;
  visible?: boolean;
  placement?: FloatingActionButtonPlacement;
  className?: string;
  style?: StyleProp<ViewStyle>;
}

export function FloatingActionButton({
  icon = '↑',
  onPress,
  visible = true,
  placement = 'bottom-end',
  className,
  style,
}: FloatingActionButtonProps) {
  if (!visible) return null;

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
      style={style}
      onPress={onPress}
      activeOpacity={0.85}
    >
      {typeof icon === 'string' ? (
        <Text size="xl" weight="bold" tone="inverse">
          {icon}
        </Text>
      ) : (
        icon
      )}
    </TouchableOpacity>
  );
}
