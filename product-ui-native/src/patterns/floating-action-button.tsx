import { Text, TouchableOpacity, cn } from '@bunny-ui/ui-native';
import type React from 'react';
import type { ViewStyle } from 'react-native';

export interface FloatingActionButtonProps {
  icon?: React.ReactNode;
  onPress: () => void;
  visible?: boolean;
  className?: string;
  style?: ViewStyle;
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
        'absolute bottom-8 right-6 h-14 w-14 items-center justify-center rounded-full border border-primary-foreground bg-primary shadow-3',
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
