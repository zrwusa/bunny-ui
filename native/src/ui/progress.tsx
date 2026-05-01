import * as ProgressPrimitive from '@rn-primitives/progress';
import * as React from 'react';
import { cn } from '../internal/cn';

export interface ProgressIndicatorProps
  extends Omit<React.ComponentProps<typeof ProgressPrimitive.Indicator>, 'style'> {}

const ProgressIndicator = React.forwardRef<
  React.ElementRef<typeof ProgressPrimitive.Indicator>,
  ProgressIndicatorProps
>(({ className, ...props }, ref) => (
  <ProgressPrimitive.Indicator
    ref={ref}
    data-slot="progress-indicator"
    className={cn('h-full rounded-full bg-primary', className)}
    {...props}
  />
));
ProgressIndicator.displayName = 'ProgressIndicator';

export interface ProgressProps
  extends Omit<React.ComponentProps<typeof ProgressPrimitive.Root>, 'children'> {
  children?: React.ReactNode;
}

const ProgressRoot = React.forwardRef<
  React.ElementRef<typeof ProgressPrimitive.Root>,
  ProgressProps
>(({ value = 0, max = 100, className, children, ...props }, ref) => {
  const clampedValue = Math.min(Math.max(value ?? 0, 0), max);
  const percent = max === 0 ? 0 : Math.round((clampedValue / max) * 100);
  const primitiveMax = Math.max(Math.round(max), 0);
  const primitiveValue = Math.min(Math.max(Math.round(clampedValue), 0), primitiveMax);

  return (
    <ProgressPrimitive.Root
      ref={ref}
      data-slot="progress"
      value={primitiveValue}
      max={primitiveMax}
      className={cn('relative h-2 w-full overflow-hidden rounded-full bg-muted', className)}
      {...props}
    >
      {children ?? (
        <ProgressPrimitive.Indicator
          data-slot="progress-indicator"
          className="h-full rounded-full bg-primary"
          style={{ width: `${percent}%` }}
        />
      )}
    </ProgressPrimitive.Root>
  );
});
ProgressRoot.displayName = 'Progress';

export const Progress = Object.assign(ProgressRoot, {
  Indicator: ProgressIndicator,
});

export { ProgressIndicator };
