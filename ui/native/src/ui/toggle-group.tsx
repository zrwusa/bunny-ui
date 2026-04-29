import * as ToggleGroupPrimitive from '@rn-primitives/toggle-group';
import type { ReactNode } from 'react';
import { cn } from '../internal/cn';
import { Text } from './text';

type ToggleGroupSingleProps = {
  type: 'single';
  value: string | undefined;
  onValueChange: (value: string | undefined) => void;
  children: ReactNode;
  disabled?: boolean;
  className?: string;
};

type ToggleGroupMultipleProps = {
  type: 'multiple';
  value: string[];
  onValueChange: (value: string[]) => void;
  children: ReactNode;
  disabled?: boolean;
  className?: string;
};

type ToggleGroupProps = ToggleGroupSingleProps | ToggleGroupMultipleProps;

export function ToggleGroup({ children, disabled = false, className, ...props }: ToggleGroupProps) {
  return (
    <ToggleGroupPrimitive.Root
      {...props}
      disabled={disabled}
      className={cn('flex-row flex-wrap gap-2', className)}
    >
      {children}
    </ToggleGroupPrimitive.Root>
  );
}

interface ToggleGroupItemProps {
  value: string;
  children: ReactNode;
  disabled?: boolean;
  className?: string;
  textClassName?: string;
}

export function ToggleGroupItem({
  value,
  children,
  disabled = false,
  className,
  textClassName,
}: ToggleGroupItemProps) {
  const rootContext = ToggleGroupPrimitive.useRootContext();
  const pressed = ToggleGroupPrimitive.utils.getIsSelected(rootContext.value, value);

  return (
    <ToggleGroupPrimitive.Item
      value={value}
      disabled={disabled}
      className={cn(
        'min-h-10 min-w-10 items-center justify-center rounded-lg border px-3 py-2',
        pressed ? 'border-primary bg-primary' : 'border-border bg-card',
        disabled && 'opacity-50',
        className
      )}
    >
      <Text
        className={cn(pressed ? 'text-primary-foreground' : 'text-foreground', textClassName)}
        weight="medium"
      >
        {children}
      </Text>
    </ToggleGroupPrimitive.Item>
  );
}
