'use client';

import { componentClasses } from '@bunny-ui/design-tokens';
import {
  type ButtonHTMLAttributes,
  type ComponentProps,
  type ReactNode,
  createContext,
  useContext,
  useState,
} from 'react';
import { cn } from '../internal/cn';

const c = componentClasses.radioGroup;

interface RadioContextValue {
  value?: string;
  setValue: (value: string) => void;
  name?: string;
  disabled?: boolean;
}

const RadioContext = createContext<RadioContextValue | null>(null);

export interface RadioGroupRootProps extends Omit<ComponentProps<'div'>, 'style'> {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  name?: string;
  disabled?: boolean;
}

export interface RadioGroupItemProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'style' | 'value'> {
  value: string;
}

function RadioGroupRoot({
  className,
  value,
  defaultValue,
  onValueChange,
  name,
  disabled,
  ...props
}: RadioGroupRootProps) {
  const isControlled = value !== undefined;
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
  const current = value ?? uncontrolledValue;
  return (
    <RadioContext.Provider
      value={{
        value: current,
        name,
        disabled,
        setValue: (next) => {
          if (!isControlled) setUncontrolledValue(next);
          onValueChange?.(next);
        },
      }}
    >
      <div role="radiogroup" className={cn('flex flex-col', c.gap, className)} {...props} />
    </RadioContext.Provider>
  );
}

function RadioGroupItem({ className, value, disabled, children, ...props }: RadioGroupItemProps) {
  const context = useContext(RadioContext);
  const checked = context?.value === value;
  const isDisabled = disabled || context?.disabled;
  return (
    <button
      type="button"
      role="radio"
      aria-checked={checked}
      disabled={isDisabled}
      data-state={checked ? 'checked' : 'unchecked'}
      className={cn(
        'inline-flex shrink-0 items-center justify-center bg-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-muted',
        checked ? 'border-primary' : 'border-input',
        c.itemSize,
        c.radius,
        c.border,
        className
      )}
      onClick={(event) => {
        props.onClick?.(event);
        if (event.defaultPrevented || isDisabled) return;
        context?.setValue(value);
      }}
      {...props}
    >
      {checked && <span className={cn('rounded-full bg-primary', c.indicatorSize)} />}
      {children as ReactNode}
    </button>
  );
}

export const RadioGroup = Object.assign(RadioGroupRoot, { Item: RadioGroupItem });

export type RadioGroupProps = RadioGroupRootProps;
export { RadioGroupItem };
