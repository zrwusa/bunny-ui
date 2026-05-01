import { componentClasses } from '@bunny-ui/design-tokens';
import { type ReactNode, createContext, useContext, useState } from 'react';
import type { PressableProps, ViewProps } from 'react-native';
import { cn } from '../internal/cn';
import { Pressable, View } from '../primitives';

const c = componentClasses.radioGroup;

interface RadioContextValue {
  value?: string;
  setValue: (value: string) => void;
  disabled?: boolean;
}

const RadioContext = createContext<RadioContextValue | null>(null);

export interface RadioGroupRootProps extends Omit<ViewProps, 'style'> {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  disabled?: boolean;
  children?: ReactNode;
}

export interface RadioGroupItemProps extends Omit<PressableProps, 'style'> {
  value: string;
  children?: ReactNode;
}

function RadioGroupRoot({
  className,
  value,
  defaultValue,
  onValueChange,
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
        disabled,
        setValue: (next) => {
          if (!isControlled) setUncontrolledValue(next);
          onValueChange?.(next);
        },
      }}
    >
      <View accessibilityRole="radiogroup" className={cn(c.gap, className)} {...props} />
    </RadioContext.Provider>
  );
}

function RadioGroupItem({
  className,
  value,
  disabled,
  onPress,
  children,
  ...props
}: RadioGroupItemProps) {
  const context = useContext(RadioContext);
  const checked = context?.value === value;
  const isDisabled = disabled || context?.disabled;
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ checked, disabled: Boolean(isDisabled) }}
      disabled={isDisabled}
      className={cn(
        'shrink-0 items-center justify-center bg-background',
        checked ? 'border-primary' : 'border-input',
        isDisabled && 'bg-muted',
        c.itemSize,
        c.radius,
        c.border,
        className
      )}
      onPress={(event) => {
        onPress?.(event);
        if (isDisabled) return;
        context?.setValue(value);
      }}
      {...props}
    >
      {checked && <View className={cn('bg-primary', c.indicatorSize, c.radius)} />}
      {children}
    </Pressable>
  );
}

export const RadioGroup = Object.assign(RadioGroupRoot, { Item: RadioGroupItem });

export type RadioGroupProps = RadioGroupRootProps;
export { RadioGroupItem };
