import * as HoverCardPrimitive from '@rn-primitives/hover-card';
import type { ReactNode } from 'react';
import { cn } from '../internal/cn';
import { Pressable, View } from '../primitives';

interface HoverCardProps {
  children: ReactNode;
  onOpenChange?: (open: boolean) => void;
}

export function HoverCard({ children, onOpenChange }: HoverCardProps) {
  return <HoverCardPrimitive.Root onOpenChange={onOpenChange}>{children}</HoverCardPrimitive.Root>;
}

interface HoverCardTriggerProps {
  children: ReactNode;
  className?: string;
}

export function HoverCardTrigger({ children, className }: HoverCardTriggerProps) {
  return (
    <HoverCardPrimitive.Trigger asChild>
      <Pressable className={className}>{children}</Pressable>
    </HoverCardPrimitive.Trigger>
  );
}

interface HoverCardContentProps {
  children: ReactNode;
  className?: string;
  sideOffset?: number;
}

export function HoverCardContent({ children, className, sideOffset = 8 }: HoverCardContentProps) {
  return (
    <HoverCardPrimitive.Portal>
      <HoverCardPrimitive.Overlay asChild>
        <Pressable className="absolute inset-0" />
      </HoverCardPrimitive.Overlay>
      <HoverCardPrimitive.Content align="center" avoidCollisions sideOffset={sideOffset} asChild>
        <View className={cn('w-64 rounded-xl border border-border bg-card p-4', className)}>
          {children}
        </View>
      </HoverCardPrimitive.Content>
    </HoverCardPrimitive.Portal>
  );
}
