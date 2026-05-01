import { Button } from '@bunny-ui/web';
import { cn } from '@bunny-ui/web';
import type { ReactNode } from 'react';

export interface SsoLoginPanelProps {
  title?: ReactNode;
  description?: ReactNode;
  ctaLabel: ReactNode;
  onContinue: () => void;
  ctaDisabled?: boolean;
  hint?: ReactNode;
  className?: string;
  titleClassName?: string;
  descriptionClassName?: string;
  ctaClassName?: string;
  hintClassName?: string;
}

/**
 * Product pattern: shared SSO login panel used inside auth entry dialogs/surfaces.
 */
export function SsoLoginPanel({
  title = 'Sign In',
  description,
  ctaLabel,
  onContinue,
  ctaDisabled = false,
  hint,
  className,
  titleClassName,
  descriptionClassName,
  ctaClassName,
  hintClassName,
}: SsoLoginPanelProps) {
  return (
    <div className={cn('space-y-4 py-2', className)}>
      <div className="space-y-2 text-center">
        <h2 className={cn('text-xl text-white', titleClassName)}>{title}</h2>
        {description ? (
          <p className={cn('text-sm text-white/60', descriptionClassName)}>{description}</p>
        ) : null}
      </div>

      <Button
        type="button"
        className={cn('w-full', ctaClassName)}
        onClick={onContinue}
        disabled={ctaDisabled}
      >
        {ctaLabel}
      </Button>

      {hint ? (
        <p className={cn('text-center text-sm text-white/45', hintClassName)}>{hint}</p>
      ) : null}
    </div>
  );
}
