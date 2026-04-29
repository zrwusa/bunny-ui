import { Text, View, cn } from '@bunny-ui/ui-native';
import type React from 'react';
import type { StyleProp, ViewProps, ViewStyle } from 'react-native';

export interface ProductHeaderProps extends ViewProps {
  title: string;
  subtitle?: string;
  leftSlot?: React.ReactNode;
  rightSlot?: React.ReactNode;
  topInset?: number;
  style?: StyleProp<ViewStyle>;
  titleClassName?: string;
  subtitleClassName?: string;
}

export function ProductHeader({
  title,
  subtitle,
  leftSlot,
  rightSlot,
  topInset,
  className,
  style,
  titleClassName,
  subtitleClassName,
  ...props
}: ProductHeaderProps) {
  return (
    <View
      className={cn('bg-primary shadow-2', className)}
      style={[topInset == null ? undefined : { paddingTop: topInset }, style]}
      {...props}
    >
      <View className="min-h-14 flex-row items-center justify-between px-6 py-2">
        {leftSlot ?? <View className="h-10 w-10" />}
        <View className="flex-1 items-center justify-center px-2">
          <Text
            className={cn('text-primary-foreground', titleClassName)}
            align="center"
            size="lg"
            weight="semibold"
          >
            {title}
          </Text>
          {subtitle ? (
            <Text
              className={cn('text-primary-foreground', subtitleClassName)}
              align="center"
              size="xs"
            >
              {subtitle}
            </Text>
          ) : null}
        </View>
        {rightSlot ?? <View className="h-10 w-10" />}
      </View>
    </View>
  );
}
