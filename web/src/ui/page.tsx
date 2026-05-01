import { type ComponentProps, createElement } from 'react';
import { cn } from '../internal/cn';
import { assertGovernedProps } from '../primitives/assert-governed-props';

const isDev = process.env.NODE_ENV !== 'production';

export interface PageProps extends Omit<ComponentProps<'main'>, 'style'> {}

/**
 * Full-height themed page surface. Web counterpart of native `Screen`.
 */
export function Page({ className, ...rest }: PageProps) {
  if (isDev) {
    const restWithStyle = rest as { style?: unknown };
    assertGovernedProps('main', {
      className: typeof className === 'string' ? className : undefined,
      style: restWithStyle.style,
    });
  }
  const userClass = typeof className === 'string' ? className : undefined;
  const merged = cn('min-h-screen bg-background text-foreground', userClass);
  return createElement('main', {
    'data-bunny': 'page',
    ...rest,
    className: merged && merged.length > 0 ? merged : undefined,
  } as ComponentProps<'main'>);
}

Page.displayName = 'bunny.page';
