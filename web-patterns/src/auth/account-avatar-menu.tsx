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
  triggerClassName: string;
  menuClassName: string;
  viaClassName?: string;
  nameClassName?: string;
  emailClassName?: string;
  signOutClassName?: string;
  signOutEverywhereClassName?: string;
  className?: string;
}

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
  triggerClassName,
  menuClassName,
  viaClassName,
  nameClassName,
  emailClassName,
  signOutClassName,
  signOutEverywhereClassName,
  className,
}: AccountAvatarMenuProps) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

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
          'flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold',
          triggerClassName
        )}
      >
        {initial}
      </button>

      {open ? (
        <div
          className={cn(
            'absolute right-0 top-11 w-52 overflow-hidden rounded-lg border shadow-xl',
            menuClassName
          )}
        >
          <div className="border-b border-white/10 px-4 py-3">
            <p className={cn('text-sm font-semibold text-white', nameClassName)}>{name}</p>
            {email ? <p className={cn('text-xs text-white/45', emailClassName)}>{email}</p> : null}
            {viaLabel ? <p className={cn('mt-1 text-xs', viaClassName)}>{viaLabel}</p> : null}
          </div>

          {menuContent ? <div className="border-b border-white/10">{menuContent}</div> : null}

          <button
            type="button"
            onClick={async () => {
              setOpen(false);
              await onSignOut();
            }}
            className={cn(
              'w-full bg-transparent px-4 py-2.5 text-left text-sm text-white/65 transition-colors hover:bg-white/5 hover:text-white',
              signOutClassName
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
              'w-full border-0 border-t border-white/10 bg-transparent px-4 py-2.5 text-left text-sm text-red-300 transition-colors hover:bg-red-500/10',
              signOutEverywhereClassName
            )}
          >
            Sign Out VFH Everywhere
          </button>
        </div>
      ) : null}
    </div>
  );
}
