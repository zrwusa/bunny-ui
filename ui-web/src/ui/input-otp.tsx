'use client';

import * as React from 'react';
import { cn } from '../internal/cn';

export interface InputOTPProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  maxLength?: number;
  value?: string;
  onChange?: (value: string) => void;
  containerClassName?: string;
}

const InputOTP = React.forwardRef<HTMLInputElement, InputOTPProps>(
  (
    {
      className,
      containerClassName,
      maxLength = 6,
      value,
      onChange,
      disabled,
      inputMode = 'numeric',
      pattern = '[0-9]*',
      autoComplete = 'one-time-code',
      ...props
    },
    ref
  ) => {
    const inputRef = React.useRef<HTMLInputElement>(null);

    React.useImperativeHandle(ref, () => inputRef.current as HTMLInputElement, []);

    const slots = Array.from({ length: maxLength }, (_, index) => value?.[index] ?? '');

    return (
      <div className={cn('relative', containerClassName)}>
        <input
          ref={inputRef}
          className={cn('sr-only', className)}
          value={value ?? ''}
          onChange={(event) => {
            const nextValue = event.target.value.replace(/\s+/g, '').slice(0, maxLength);
            onChange?.(nextValue);
          }}
          maxLength={maxLength}
          disabled={disabled}
          inputMode={inputMode}
          pattern={pattern}
          autoComplete={autoComplete}
          {...props}
        />
        <button
          type="button"
          className="flex items-center gap-2"
          onClick={() => inputRef.current?.focus()}
          disabled={disabled}
        >
          {slots.map((slot, index) => {
            const isActive = (value?.length ?? 0) === index;
            const isFilled = slot.length > 0;

            return (
              <div
                key={`otp-slot-${index}`}
                aria-hidden="true"
                className={cn(
                  'flex h-10 w-10 items-center justify-center rounded-md border border-input bg-background text-sm font-medium shadow-sm transition-colors',
                  isFilled && 'text-foreground',
                  isActive && !disabled && 'border-ring ring-2 ring-ring ring-offset-2',
                  disabled && 'cursor-not-allowed opacity-50'
                )}
              >
                {slot || <span className="text-muted-foreground">•</span>}
              </div>
            );
          })}
        </button>
      </div>
    );
  }
);
InputOTP.displayName = 'InputOTP';

export { InputOTP };
