import * as TogglePrimitive from '@rn-primitives/toggle';
import type { ReactNode } from 'react';
import { cn } from '../internal/cn';
import { Text } from './text';

interface ToggleProps {
  pressed: boolean;
  onPressedChange: (pressed: boolean) => void;
  children: ReactNode;
  disabled?: boolean;
  className?: string;
}

export function Toggle({
  pressed,
  onPressedChange,
  children,
  disabled = false,
  className,
}: ToggleProps) {
  return (
    <TogglePrimitive.Root
      pressed={pressed}
      onPressedChange={onPressedChange}
      disabled={disabled}
      className={cn(
        'min-h-10 min-w-10 items-center justify-center rounded-lg border px-3 py-2',
        pressed ? 'border-primary bg-primary' : 'border-border bg-card',
        disabled && 'opacity-50',
        className
      )}
    >
      <Text className={pressed ? 'text-primary-foreground' : 'text-foreground'} weight="medium">
        {children}
      </Text>
    </TogglePrimitive.Root>
  );
}
