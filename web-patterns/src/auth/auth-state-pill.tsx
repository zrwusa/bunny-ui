import { cn } from '@bunny-ui/web';
import type { ReactNode } from 'react';

export interface AuthStatePillProps {
  label: ReactNode;
  detail?: string;
  tone?: 'default' | 'success' | 'info' | 'warning' | 'destructive';
  className?: string;
}

const toneClasses = {
  default: {
    surface: 'border-border bg-card text-card-foreground',
    dot: 'bg-primary',
    detail: 'text-muted-foreground',
  },
  success: {
    surface: 'border-success/30 bg-success-subtle text-success-subtle-foreground',
    dot: 'bg-success',
    detail: 'text-success-subtle-foreground/70',
  },
  info: {
    surface: 'border-info/30 bg-info-subtle text-info-subtle-foreground',
    dot: 'bg-info',
    detail: 'text-info-subtle-foreground/70',
  },
  warning: {
    surface: 'border-warning/30 bg-warning-subtle text-warning-subtle-foreground',
    dot: 'bg-warning',
    detail: 'text-warning-subtle-foreground/70',
  },
  destructive: {
    surface: 'border-destructive/30 bg-destructive/10 text-destructive',
    dot: 'bg-destructive',
    detail: 'text-destructive/70',
  },
} as const;

/**
 * Product pattern: signed-in auth state pill for web auth/demo surfaces.
 */
export function AuthStatePill({ label, detail, tone = 'default', className }: AuthStatePillProps) {
  const classes = toneClasses[tone];

  return (
    <div
      className={cn(
        'inline-flex flex-wrap items-center gap-2 rounded-full border px-5 py-2 text-sm',
        classes.surface,
        className
      )}
    >
      <div className={cn('h-2 w-2 rounded-full', classes.dot)} />
      <span>{label}</span>
      {detail ? <span className={classes.detail}>{detail}</span> : null}
    </div>
  );
}
