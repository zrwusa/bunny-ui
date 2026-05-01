import type * as React from 'react';

import { cn } from '../internal/cn';

function Item({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'flex items-start gap-3 rounded-lg border bg-card p-4 text-card-foreground',
        className
      )}
      {...props}
    />
  );
}

function ItemMedia({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('flex shrink-0 items-center justify-center', className)} {...props} />;
}

function ItemContent({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('min-w-0 flex-1 space-y-1', className)} {...props} />;
}

function ItemHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('flex items-start justify-between gap-3', className)} {...props} />;
}

function ItemTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return <h4 className={cn('truncate text-sm font-medium leading-none', className)} {...props} />;
}

function ItemDescription({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn('text-sm text-muted-foreground', className)} {...props} />;
}

function ItemActions({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('flex shrink-0 items-center gap-2', className)} {...props} />;
}

export { Item, ItemMedia, ItemContent, ItemHeader, ItemTitle, ItemDescription, ItemActions };
