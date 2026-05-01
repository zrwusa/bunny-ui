import type { ViewProps } from 'react-native';
import { cn } from '../internal/cn';
import { View } from '../primitives';

export interface ScreenProps extends Omit<ViewProps, 'style'> {}

/**
 * Full-height themed screen surface. Native counterpart of web `Page`.
 */
export function Screen({ className, ...props }: ScreenProps) {
  return <View className={cn('flex-1 bg-background', className)} {...props} />;
}

Screen.displayName = 'Screen';
