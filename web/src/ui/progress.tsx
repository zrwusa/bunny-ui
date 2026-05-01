'use client';

import * as ProgressPrimitive from '@radix-ui/react-progress';
import * as React from 'react';

import { cn } from '../internal/cn';

export interface ProgressProps
  extends React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Root> {}
export interface ProgressIndicatorProps
  extends React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Indicator> {}

const ProgressIndicator = React.forwardRef<
  React.ElementRef<typeof ProgressPrimitive.Indicator>,
  ProgressIndicatorProps
>(({ className, ...props }, ref) => (
  <ProgressPrimitive.Indicator
    ref={ref}
    data-slot="progress-indicator"
    className={cn('h-full w-full flex-1 bg-primary transition-all', className)}
    {...props}
  />
));
ProgressIndicator.displayName = 'ProgressIndicator';

const ProgressRoot = React.forwardRef<
  React.ElementRef<typeof ProgressPrimitive.Root>,
  ProgressProps
>(({ className, value, children, ...props }, ref) => (
  <ProgressPrimitive.Root
    ref={ref}
    data-slot="progress"
    className={cn('relative h-2 w-full overflow-hidden rounded-full bg-secondary', className)}
    value={value}
    {...props}
  >
    {children ?? <ProgressIndicator style={{ transform: `translateX(-${100 - (value ?? 0)}%)` }} />}
  </ProgressPrimitive.Root>
));
ProgressRoot.displayName = ProgressPrimitive.Root.displayName;

export const Progress = Object.assign(ProgressRoot, {
  Indicator: ProgressIndicator,
});

export { ProgressIndicator };
