'use client';

import { Button, cn } from '@bunny-ui/web';

export interface AuthAvatarTriggerProps {
  onClick: () => void;
  title?: string;
  tone?: 'default' | 'inverse';
  className?: string;
}

const toneClasses = {
  default:
    'border-border bg-transparent text-muted-foreground hover:bg-accent hover:text-accent-foreground',
  inverse: 'border-white/15 bg-transparent text-white/60 hover:bg-white/10 hover:text-white',
} as const;

/**
 * Product pattern: signed-out avatar trigger used in compact web headers.
 */
export function AuthAvatarTrigger({
  onClick,
  title = 'Sign In',
  tone = 'inverse',
  className,
}: AuthAvatarTriggerProps) {
  return (
    <Button
      type="button"
      variant="outline"
      title={title}
      aria-label={title}
      className={cn('h-9 w-9 rounded-full p-0', toneClasses[tone], className)}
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
      >
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    </Button>
  );
}
