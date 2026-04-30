import * as TooltipPrimitive from '@rn-primitives/tooltip';
import type { ReactNode } from 'react';
import { cn } from '../internal/cn';
import { Pressable, View } from '../primitives';

interface TooltipProps {
  children: ReactNode;
  onOpenChange?: (open: boolean) => void;
}

export function Tooltip({ children, onOpenChange }: TooltipProps) {
  return <TooltipPrimitive.Root onOpenChange={onOpenChange}>{children}</TooltipPrimitive.Root>;
}

interface TooltipTriggerProps {
  children: ReactNode;
  className?: string;
}

export function TooltipTrigger({ children, className }: TooltipTriggerProps) {
  return (
    <TooltipPrimitive.Trigger asChild>
      <Pressable className={className}>{children}</Pressable>
    </TooltipPrimitive.Trigger>
  );
}

interface TooltipContentProps {
  children: ReactNode;
  className?: string;
  sideOffset?: number;
}

export function TooltipContent({ children, className, sideOffset = 8 }: TooltipContentProps) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Overlay asChild>
        <Pressable className="absolute inset-0" />
      </TooltipPrimitive.Overlay>
      <TooltipPrimitive.Content
        align="center"
        side="top"
        avoidCollisions
        sideOffset={sideOffset}
        asChild
      >
        <View
          className={cn('max-w-72 rounded-md border border-border bg-card px-3 py-2', className)}
        >
          {children}
        </View>
      </TooltipPrimitive.Content>
    </TooltipPrimitive.Portal>
  );
}
