'use client';

import { cn } from '@bunny-ui/web';
import type { ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';

export interface AccountAvatarMenuProps {
  initial: string;
  name: string;
  email?: string;
  viaLabel?: string;
  menuContent?: ReactNode;
  onSignOut: () => void | Promise<void>;
  onSignOutEverywhere: () => void | Promise<void>;
  /** Overall contrast treatment for compact app headers. */
  tone?: 'default' | 'inverse';
  className?: string;
}

const toneClasses = {
  default: {
    trigger: 'bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground',
    menu: 'border-border bg-card text-card-foreground',
    divider: 'border-border',
    name: 'text-card-foreground',
    secondary: 'text-muted-foreground',
    item: 'text-muted-foreground hover:bg-accent hover:text-accent-foreground',
    danger: 'border-border text-destructive hover:bg-destructive/10',
  },
  inverse: {
    trigger: 'bg-white/15 text-white/75 hover:bg-white/25 hover:text-white',
    menu: 'border-white/15 bg-black/90 text-white',
    divider: 'border-white/10',
    name: 'text-white',
    secondary: 'text-white/45',
    item: 'text-white/65 hover:bg-white/5 hover:text-white',
    danger: 'border-white/10 text-destructive hover:bg-destructive/10',
  },
} as const;

/**
 * Product pattern: authenticated avatar trigger + account action menu for web apps.
 */
export function AccountAvatarMenu({
  initial,
  name,
  email,
  viaLabel,
  menuContent,
  onSignOut,
  onSignOutEverywhere,
  tone = 'default',
  className,
}: AccountAvatarMenuProps) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const classes = toneClasses[tone];

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div ref={menuRef} className={cn('relative', className)}>
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        className={cn(
          'flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold transition-colors',
          classes.trigger
        )}
      >
        {initial}
      </button>

      {open ? (
        <div
          className={cn(
            'absolute right-0 top-11 w-52 overflow-hidden rounded-lg border shadow-xl',
            classes.menu
          )}
        >
          <div className={cn('border-b px-4 py-3', classes.divider)}>
            <p className={cn('text-sm font-semibold', classes.name)}>{name}</p>
            {email ? <p className={cn('text-xs', classes.secondary)}>{email}</p> : null}
            {viaLabel ? <p className={cn('mt-1 text-xs', classes.secondary)}>{viaLabel}</p> : null}
          </div>

          {menuContent ? (
            <div className={cn('border-b', classes.divider)}>{menuContent}</div>
          ) : null}

          <button
            type="button"
            onClick={async () => {
              setOpen(false);
              await onSignOut();
            }}
            className={cn(
              'w-full bg-transparent px-4 py-2.5 text-left text-sm transition-colors',
              classes.item
            )}
          >
            Sign Out
          </button>

          <button
            type="button"
            onClick={async () => {
              setOpen(false);
              await onSignOutEverywhere();
            }}
            className={cn(
              'w-full border-0 border-t bg-transparent px-4 py-2.5 text-left text-sm transition-colors',
              classes.danger
            )}
          >
            Sign Out VFH Everywhere
          </button>
        </div>
      ) : null}
    </div>
  );
}
