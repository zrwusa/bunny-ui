import { componentClasses } from '@bunny-ui/design-tokens';
import type { ComponentProps } from 'react';
import { cn } from '../internal/cn';

const c = componentClasses.separator;

export interface SeparatorProps extends Omit<ComponentProps<'div'>, 'style'> {
  orientation?: 'horizontal' | 'vertical';
  decorative?: boolean;
}

/** Governed divider primitive for layout separation. */
export function Separator({
  className,
  orientation = 'horizontal',
  decorative = true,
  ref,
  ...props
}: SeparatorProps) {
  const isVertical = orientation === 'vertical';
  return (
    <div
      ref={ref}
      data-slot="separator"
      data-orientation={orientation}
      role={decorative ? 'none' : 'separator'}
      aria-orientation={decorative ? undefined : orientation}
      className={cn(
        'shrink-0 bg-border',
        isVertical ? [c.verticalThickness, 'self-stretch'] : [c.thickness, 'w-full'],
        className
      )}
      {...props}
    />
  );
}
