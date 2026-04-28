import * as ProgressPrimitive from '@rn-primitives/progress';
import * as React from 'react';
import { cn } from '../internal/cn';

export interface ProgressIndicatorProps
  extends React.ComponentProps<typeof ProgressPrimitive.Indicator> {}

export const ProgressIndicator = React.forwardRef<
  React.ElementRef<typeof ProgressPrimitive.Indicator>,
  ProgressIndicatorProps
>(({ className, ...props }, ref) => (
  <ProgressPrimitive.Indicator
    ref={ref}
    className={cn('h-full rounded-full bg-primary', className)}
    {...props}
  />
));
ProgressIndicator.displayName = 'ProgressIndicator';

export interface ProgressProps
  extends Omit<React.ComponentProps<typeof ProgressPrimitive.Root>, 'children'> {
  indicatorClassName?: string;
}

export const Progress = React.forwardRef<
  React.ElementRef<typeof ProgressPrimitive.Root>,
  ProgressProps
>(({ value = 0, max = 100, className, indicatorClassName, ...props }, ref) => {
  const clampedValue = Math.min(Math.max(value ?? 0, 0), max);
  const percent = max === 0 ? 0 : Math.round((clampedValue / max) * 100);

  return (
    <ProgressPrimitive.Root
      ref={ref}
      value={clampedValue}
      max={max}
      className={cn('relative h-2 w-full overflow-hidden rounded-full bg-muted', className)}
      {...props}
    >
      <ProgressIndicator className={indicatorClassName} style={{ width: `${percent}%` }} />
    </ProgressPrimitive.Root>
  );
});
Progress.displayName = 'Progress';
