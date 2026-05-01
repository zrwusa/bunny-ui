import * as AspectRatioPrimitive from '@rn-primitives/aspect-ratio';
import type { ReactNode } from 'react';
import { cn } from '../internal/cn';

interface AspectRatioProps {
  children: ReactNode;
  ratio?: number;
  className?: string;
}

export function AspectRatio({ children, ratio = 1, className }: AspectRatioProps) {
  return (
    <AspectRatioPrimitive.Root ratio={ratio} className={cn('overflow-hidden', className)}>
      {children}
    </AspectRatioPrimitive.Root>
  );
}
