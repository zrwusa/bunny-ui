import { Text, TouchableOpacity, cn } from '@bunny-ui/ui-native';
import type React from 'react';
import type { StyleProp, ViewStyle } from 'react-native';

const floatingActionButtonPosition: ViewStyle = {
  position: 'absolute',
  right: 24,
  bottom: 32,
};

export interface FloatingActionButtonProps {
  icon?: React.ReactNode;
  onPress: () => void;
  visible?: boolean;
  className?: string;
  style?: StyleProp<ViewStyle>;
}

export function FloatingActionButton({
  icon = '↑',
  onPress,
  visible = true,
  className,
  style,
}: FloatingActionButtonProps) {
  if (!visible) return null;

  return (
    <TouchableOpacity
      className={cn(
        'h-14 w-14 items-center justify-center rounded-full border border-primary-foreground bg-primary shadow-3',
        className
      )}
      style={[floatingActionButtonPosition, style]}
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
