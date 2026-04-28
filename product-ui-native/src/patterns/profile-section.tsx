import { Text, cn } from '@bunny-ui/ui-native';
import type React from 'react';
import { View, type ViewProps } from 'react-native';

export interface ProfileSectionProps extends ViewProps {
  title: string;
  rightAction?: React.ReactNode;
  children: React.ReactNode;
}

export function ProfileSection({
  title,
  rightAction,
  children,
  className,
  ...props
}: ProfileSectionProps) {
  return (
    <View className={cn('gap-3', className)} {...props}>
      <View className="flex-row items-center justify-between">
        <Text size="lg" weight="bold">
          {title}
        </Text>
        {rightAction}
      </View>
      {children}
    </View>
  );
}
