import { Card, CardContent, Text, View, cn } from '@bunny-ui/ui-native';
import type React from 'react';
import { TouchableOpacity, type ViewStyle } from 'react-native';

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
      style={style}
      className="mb-4 w-40"
    >
      <Card className={cn('overflow-hidden', disabled && 'opacity-60', className)}>
        <CardContent className="items-center gap-2 p-4">
          {badge ? <View className="absolute right-3 top-3 z-10">{badge}</View> : null}
          {icon ? <View className="min-h-12 items-center justify-center">{icon}</View> : null}
          <Text align="center" weight="semibold">
            {title}
          </Text>
          {description ? (
            <Text align="center" size="sm" tone="secondary">
              {description}
            </Text>
          ) : null}
        </CardContent>
      </Card>
    </TouchableOpacity>
  );
}
