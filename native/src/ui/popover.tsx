import * as PopoverPrimitive from '@rn-primitives/popover';
import type { ReactNode } from 'react';
import { cn } from '../internal/cn';
import { Pressable, View } from '../primitives';

interface PopoverProps {
  children: ReactNode;
  onOpenChange?: (open: boolean) => void;
}

export function Popover({ children, onOpenChange }: PopoverProps) {
  return <PopoverPrimitive.Root onOpenChange={onOpenChange}>{children}</PopoverPrimitive.Root>;
}

interface PopoverTriggerProps {
  children: ReactNode;
  className?: string;
}

export function PopoverTrigger({ children, className }: PopoverTriggerProps) {
  return (
    <PopoverPrimitive.Trigger asChild>
      <Pressable className={className}>{children}</Pressable>
    </PopoverPrimitive.Trigger>
  );
}

interface PopoverContentProps {
  children: ReactNode;
  className?: string;
  sideOffset?: number;
}

export function PopoverContent({ children, className, sideOffset = 8 }: PopoverContentProps) {
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Overlay asChild>
        <Pressable className="absolute inset-0" />
      </PopoverPrimitive.Overlay>
      <PopoverPrimitive.Content align="center" avoidCollisions sideOffset={sideOffset} asChild>
        <View className={cn('min-w-40 rounded-xl border border-border bg-card p-4', className)}>
          {children}
        </View>
      </PopoverPrimitive.Content>
    </PopoverPrimitive.Portal>
  );
}

interface PopoverCloseProps {
  children: ReactNode;
  className?: string;
}

export function PopoverClose({ children, className }: PopoverCloseProps) {
  return (
    <PopoverPrimitive.Close asChild>
      <Pressable className={className}>{children}</Pressable>
    </PopoverPrimitive.Close>
  );
}
