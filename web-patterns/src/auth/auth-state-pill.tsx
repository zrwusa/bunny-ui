import { cn } from '@bunny-ui/web';
import type { ReactNode } from 'react';

export interface AuthStatePillProps {
  label: ReactNode;
  detail?: string;
  accentColorClassName: string;
  surfaceClassName: string;
  className?: string;
}

/**
 * Product pattern: signed-in auth state pill for web auth/demo surfaces.
 */
export function AuthStatePill({
  label,
  detail,
  accentColorClassName,
  surfaceClassName,
  className,
}: AuthStatePillProps) {
  return (
    <div
      className={cn(
        'inline-flex flex-wrap items-center gap-2 rounded-full border px-5 py-2 text-sm text-white/90',
        surfaceClassName,
        className
      )}
    >
      <div className={cn('h-2 w-2 rounded-full', accentColorClassName)} />
      <span>{label}</span>
      {detail ? <span className="text-white/45">{detail}</span> : null}
    </div>
  );
}
