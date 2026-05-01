'use client';

import { componentClasses } from '@bunny-ui/design-tokens';
import { type ButtonHTMLAttributes, useState } from 'react';
import { cn } from '../internal/cn';

const c = componentClasses.checkbox;

export interface CheckboxProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'value'> {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}

export function Checkbox({
  className,
  checked,
  defaultChecked = false,
  onCheckedChange,
  disabled,
  ...props
}: CheckboxProps) {
  const isControlled = checked !== undefined;
  const [uncontrolledChecked, setUncontrolledChecked] = useState(defaultChecked);
  const current = checked ?? uncontrolledChecked;

  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={current}
      disabled={disabled}
      data-state={current ? 'checked' : 'unchecked'}
      className={cn(
        'inline-flex shrink-0 items-center justify-center bg-background text-primary-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground',
        current ? 'border-primary bg-primary' : 'border-input',
        c.size,
        c.radius,
        c.border,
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
      {current && (
        <svg
          viewBox="0 0 16 16"
          aria-hidden="true"
          className={cn('fill-none stroke-3 stroke-current', c.iconSize)}
        >
          <path d="M3.5 8.5 6.5 11.5 12.5 4.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </button>
  );
}
