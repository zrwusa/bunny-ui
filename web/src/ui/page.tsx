import { type ComponentProps, createElement } from 'react';
import { cn } from '../internal/cn';
export interface PageProps extends Omit<ComponentProps<'main'>, 'style'> {}

/**
 * Full-height themed page surface. Web counterpart of native `Screen`.
 */
export function Page({ className, ...rest }: PageProps) {
  const userClass = typeof className === 'string' ? className : undefined;
  const merged = cn('min-h-screen bg-background text-foreground', userClass);
  return createElement('main', {
    'data-bunny': 'page',
    ...rest,
    className: merged && merged.length > 0 ? merged : undefined,
  } as ComponentProps<'main'>);
}

Page.displayName = 'bunny.page';
