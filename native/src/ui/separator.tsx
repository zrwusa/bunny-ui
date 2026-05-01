import { componentClasses } from '@bunny-ui/design-tokens';
import type { ViewProps } from 'react-native';
import { cn } from '../internal/cn';
import { View } from '../primitives';

const c = componentClasses.separator;

export interface SeparatorProps extends Omit<ViewProps, 'style'> {
  orientation?: 'horizontal' | 'vertical';
}

/** Governed divider primitive for native layout separation. */
export function Separator({ className, orientation = 'horizontal', ...props }: SeparatorProps) {
  const isVertical = orientation === 'vertical';
  return (
    <View
      className={cn(
        'shrink-0 bg-border',
        isVertical ? [c.verticalThickness, 'self-stretch'] : [c.thickness, 'w-full'],
        className
      )}
      {...props}
    />
  );
}
