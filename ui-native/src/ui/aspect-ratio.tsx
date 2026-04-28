import * as AspectRatioPrimitive from '@rn-primitives/aspect-ratio';
import type { ReactNode } from 'react';
import type { ViewStyle } from 'react-native';
import { cn } from '../internal/cn';

interface AspectRatioProps {
  children: ReactNode;
  ratio?: number;
  className?: string;
  style?: ViewStyle;
}

export function AspectRatio({ children, ratio = 1, className, style }: AspectRatioProps) {
  return (
    <AspectRatioPrimitive.Root
      ratio={ratio}
      className={cn('overflow-hidden', className)}
      style={style}
    >
      {children}
    </AspectRatioPrimitive.Root>
  );
}
