import { componentClasses } from '@bunny-ui/design-tokens';
import { useState } from 'react';
import type { PressableProps, ViewProps } from 'react-native';
import { cn } from '../internal/cn';
import { Pressable, Text, View } from '../primitives';

const c = componentClasses.checkbox;

type CheckboxPressableProps = Omit<PressableProps, 'style'>;
type CheckboxContainerProps = Omit<ViewProps, 'style'>;

export interface CheckboxProps extends CheckboxPressableProps {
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
  onPress,
  ...props
}: CheckboxProps) {
  const isControlled = checked !== undefined;
  const [uncontrolledChecked, setUncontrolledChecked] = useState(defaultChecked);
  const current = checked ?? uncontrolledChecked;

  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked: current, disabled: Boolean(disabled) }}
      disabled={disabled}
      className={cn(
        'shrink-0 items-center justify-center bg-background',
        current ? 'border-primary bg-primary' : 'border-input',
        disabled && 'bg-muted',
        c.size,
        c.radius,
        c.border,
        className
      )}
      onPress={(event) => {
        onPress?.(event);
        if (disabled) return;
        const next = !current;
        if (!isControlled) setUncontrolledChecked(next);
        onCheckedChange?.(next);
      }}
      {...props}
    >
      {current && <Text className="font-body text-xs font-bold text-primary-foreground">✓</Text>}
    </Pressable>
  );
}

export interface CheckboxFieldProps extends CheckboxProps {
  label: string;
  description?: string;
  containerProps?: CheckboxContainerProps;
}

export function CheckboxField({
  label,
  description,
  containerProps,
  checked,
  className,
  ...props
}: CheckboxFieldProps) {
  const { className: containerClassName, ...resolvedContainerProps } = containerProps ?? {};

  return (
    <View
      className={cn('flex-row items-start gap-3', containerClassName)}
      {...resolvedContainerProps}
    >
      <Checkbox checked={checked} className={className} {...props} />
      <View className="flex-1 gap-0.5">
        <Text className="font-body font-medium text-foreground">{label}</Text>
        {description ? (
          <Text className="font-body text-xs text-muted-foreground">{description}</Text>
        ) : null}
      </View>
    </View>
  );
}
