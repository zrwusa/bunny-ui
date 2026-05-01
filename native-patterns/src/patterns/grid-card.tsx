import { Card, CardContent, Text, TouchableOpacity, View, cn } from '@bunny-ui/native';
import type React from 'react';
import type { ViewStyle } from 'react-native';

export type GridCardLayout = 'auto' | 'half';

const gridCardLayoutStyle: Record<GridCardLayout, ViewStyle | undefined> = {
  auto: undefined,
  half: { width: '48%' },
};

export interface GridCardProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  badge?: React.ReactNode;
  disabled?: boolean;
  onPress?: () => void;
  layout?: GridCardLayout;
  className?: string;
}

export function GridCard({
  icon,
  title,
  description,
  badge,
  disabled = false,
  onPress,
  layout = 'auto',
  className,
}: GridCardProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      disabled={disabled}
      onPress={onPress}
      className={className}
      style={gridCardLayoutStyle[layout]}
    >
      <Card className={cn('overflow-hidden border-0', disabled && 'opacity-60')} size="sm">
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
