'use client';

import { componentClasses } from '@bunny-ui/design-tokens';
import { type ButtonHTMLAttributes, useState } from 'react';
import { cn } from '../internal/cn';

const c = componentClasses.switch;

export interface SwitchProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'value'> {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}

export function Switch({
  className,
  checked,
  defaultChecked = false,
  onCheckedChange,
  disabled,
  ...props
}: SwitchProps) {
  const isControlled = checked !== undefined;
  const [uncontrolledChecked, setUncontrolledChecked] = useState(defaultChecked);
  const current = checked ?? uncontrolledChecked;

  return (
    <button
      type="button"
      role="switch"
      aria-checked={current}
      disabled={disabled}
      data-state={current ? 'checked' : 'unchecked'}
      className={cn(
        'inline-flex shrink-0 items-center border border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-muted',
        current ? 'bg-primary' : 'bg-muted',
        c.width,
        c.height,
        c.padding,
        c.radius,
        className
      )}
      onClick={(event) => {
        props.onClick?.(event);
        if (event.defaultPrevented || disabled) return;
        const next = !current;
        if (!isControlled) setUncontrolledChecked(next);
        onCheckedChange?.(next);
      }}
      {...props}
    >
      <span
        data-slot="switch-thumb"
        className={cn(
          'block bg-background shadow-1 transition-transform',
          current ? 'translate-x-4' : 'translate-x-0',
          c.thumbSize,
          c.thumbRadius
        )}
      />
    </button>
  );
}
