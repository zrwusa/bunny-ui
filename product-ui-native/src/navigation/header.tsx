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
      className={cn(
        'flex-row items-center justify-between bg-primary px-6 pb-4 shadow-2',
        className
      )}
      style={[topInset == null ? undefined : { paddingTop: topInset }, style]}
      {...props}
    >
      {leftSlot ?? <View className="w-10" />}
      <View className="flex-1 items-center px-2">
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
      {rightSlot ?? <View className="w-10" />}
    </View>
  );
}
