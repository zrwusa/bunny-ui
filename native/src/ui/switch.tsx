import { componentClasses } from '@bunny-ui/design-tokens';
import { useState } from 'react';
import type { PressableProps } from 'react-native';
import { cn } from '../internal/cn';
import { Pressable, View } from '../primitives';

const c = componentClasses.switch;

export interface SwitchProps extends Omit<PressableProps, 'style'> {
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
  onPress,
  ...props
}: SwitchProps) {
  const isControlled = checked !== undefined;
  const [uncontrolledChecked, setUncontrolledChecked] = useState(defaultChecked);
  const current = checked ?? uncontrolledChecked;

  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityState={{ checked: current, disabled: Boolean(disabled) }}
      disabled={disabled}
      className={cn(
        'flex-row shrink-0 items-center border border-transparent',
        current ? 'bg-primary' : 'bg-muted',
        disabled && 'bg-muted',
        c.width,
        c.height,
        c.padding,
        c.radius,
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
      <View
        className={cn('bg-background shadow-1', c.thumbSize, c.thumbRadius)}
        style={{ transform: [{ translateX: current ? 16 : 0 }] }}
      />
    </Pressable>
  );
}
