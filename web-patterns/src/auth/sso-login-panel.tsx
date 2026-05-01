import { Button, type ButtonProps, cn } from '@bunny-ui/web';
import type { ReactNode } from 'react';

export interface SsoLoginPanelProps {
  title?: ReactNode;
  description?: ReactNode;
  ctaLabel: ReactNode;
  onContinue: () => void;
  ctaDisabled?: boolean;
  hint?: ReactNode;
  /** Overall contrast treatment for the auth surface. */
  tone?: 'default' | 'inverse';
  /** Button variant from the governed Bunny UI button API. */
  ctaVariant?: ButtonProps['variant'];
  className?: string;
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
  tone = 'default',
  ctaVariant,
  className,
}: SsoLoginPanelProps) {
  const inverse = tone === 'inverse';

  return (
    <div className={cn('space-y-4 py-2', className)}>
      <div className="space-y-2 text-center">
        <h2 className={cn('text-xl', inverse ? 'text-white' : 'text-foreground')}>{title}</h2>
        {description ? (
          <p
            className={cn(
              'text-sm leading-relaxed',
              inverse ? 'text-white/70' : 'text-muted-foreground'
            )}
          >
            {description}
          </p>
        ) : null}
      </div>

      <Button
        type="button"
        className="w-full"
        variant={ctaVariant}
        onClick={onContinue}
        disabled={ctaDisabled}
      >
        {ctaLabel}
      </Button>

      {hint ? (
        <p
          className={cn('text-center text-xs', inverse ? 'text-white/40' : 'text-muted-foreground')}
        >
          {hint}
        </p>
      ) : null}
    </div>
  );
}
