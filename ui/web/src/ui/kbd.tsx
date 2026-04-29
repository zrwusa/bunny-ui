import type * as React from 'react';
import { cn } from '../internal/cn';

function Kbd({ className, ...props }: React.ComponentProps<'kbd'>) {
  return (
    <kbd
      className={cn(
        'inline-flex min-h-5 items-center rounded border bg-muted px-1.5 font-mono text-xs font-medium text-muted-foreground',
        className
      )}
      {...props}
    />
  );
}

export { Kbd };
