import { Card, CardContent, Text, TouchableOpacity, View, cn } from '@bunny-ui/ui-native';
import type React from 'react';
import type { ViewStyle } from 'react-native';

export interface GridCardProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  badge?: React.ReactNode;
  disabled?: boolean;
  onPress?: () => void;
  className?: string;
  style?: ViewStyle;
}

export function GridCard({
  icon,
  title,
  description,
  badge,
  disabled = false,
  onPress,
  className,
  style,
}: GridCardProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      disabled={disabled}
      onPress={onPress}
      style={[{ width: '48%', marginBottom: 12 }, style]}
    >
      <Card
        className={cn('overflow-hidden border-0', disabled && 'opacity-60', className)}
        size="sm"
      >
        <CardContent className="min-h-32 items-center justify-center gap-2 p-3">
          {badge ? <View className="absolute right-3 top-3 z-10">{badge}</View> : null}
          {icon ? <View className="min-h-12 items-center justify-center">{icon}</View> : null}
          <Text className="text-center" size="sm" weight="semibold">
            {title}
          </Text>
          {description ? (
            <Text className="text-center" size="sm" tone="secondary">
              {description}
            </Text>
          ) : null}
        </CardContent>
      </Card>
    </TouchableOpacity>
  );
}
