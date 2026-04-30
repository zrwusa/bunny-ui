import * as CollapsiblePrimitive from '@rn-primitives/collapsible';
import type { ReactNode } from 'react';
import { cn } from '../internal/cn';
import { Text, View } from '../primitives';

interface CollapsibleProps {
  children: ReactNode;
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  disabled?: boolean;
  className?: string;
}

export function Collapsible({
  children,
  defaultOpen,
  open,
  onOpenChange,
  disabled,
  className,
}: CollapsibleProps) {
  return (
    <CollapsiblePrimitive.Root
      defaultOpen={defaultOpen}
      open={open}
      onOpenChange={onOpenChange}
      disabled={disabled}
      className={className}
    >
      {children}
    </CollapsiblePrimitive.Root>
  );
}

interface CollapsibleTriggerProps {
  children: ReactNode;
  className?: string;
}

export function CollapsibleTrigger({ children, className }: CollapsibleTriggerProps) {
  return (
    <CollapsiblePrimitive.Trigger
      className={cn(
        'flex-row items-center justify-between rounded-xl bg-muted px-4 py-3',
        className
      )}
    >
      <View className="flex-1 flex-row items-center gap-2">{children}</View>
      <Text className="text-xs text-muted-foreground">▾</Text>
    </CollapsiblePrimitive.Trigger>
  );
}

interface CollapsibleContentProps {
  children: ReactNode;
  className?: string;
}

export function CollapsibleContent({ children, className }: CollapsibleContentProps) {
  return (
    <CollapsiblePrimitive.Content className={cn('pt-3', className)}>
      <View className="rounded-xl border border-border-light bg-card p-4">{children}</View>
    </CollapsiblePrimitive.Content>
  );
}
