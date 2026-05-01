'use client';

import { Button } from '@bunny-ui/web';
import { cn } from '@bunny-ui/web';

export interface AuthAvatarTriggerProps {
  onClick: () => void;
  title?: string;
  className?: string;
  iconClassName?: string;
}

/**
 * Product pattern: signed-out avatar trigger used in compact web headers.
 */
export function AuthAvatarTrigger({
  onClick,
  title = 'Sign In',
  className,
  iconClassName,
}: AuthAvatarTriggerProps) {
  return (
    <Button
      type="button"
      variant="outline"
      title={title}
      aria-label={title}
      className={cn(
        'h-9 w-9 rounded-full border-white/15 bg-transparent p-0 text-white/60 hover:bg-white/10 hover:text-white',
        className
      )}
      onClick={onClick}
    >
      <svg
        aria-hidden="true"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className={iconClassName}
      >
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    </Button>
  );
}
