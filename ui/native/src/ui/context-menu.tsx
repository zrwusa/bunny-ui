import * as ContextMenuPrimitive from '@rn-primitives/context-menu';
import type { ReactNode } from 'react';
import { cn } from '../internal/cn';
import { Pressable, View } from '../primitives';
import { Text } from './text';

interface ContextMenuProps {
  children: ReactNode;
  onOpenChange?: (open: boolean) => void;
}

export function ContextMenu({ children, onOpenChange }: ContextMenuProps) {
  return (
    <ContextMenuPrimitive.Root onOpenChange={onOpenChange}>{children}</ContextMenuPrimitive.Root>
  );
}

interface ContextMenuTriggerProps {
  children: ReactNode;
  className?: string;
}

export function ContextMenuTrigger({ children, className }: ContextMenuTriggerProps) {
  return (
    <ContextMenuPrimitive.Trigger asChild>
      <Pressable className={className}>{children}</Pressable>
    </ContextMenuPrimitive.Trigger>
  );
}

interface ContextMenuContentProps {
  children: ReactNode;
  className?: string;
  sideOffset?: number;
}

export function ContextMenuContent({
  children,
  className,
  sideOffset = 8,
}: ContextMenuContentProps) {
  return (
    <ContextMenuPrimitive.Portal>
      <ContextMenuPrimitive.Overlay asChild>
        <Pressable className="absolute inset-0" />
      </ContextMenuPrimitive.Overlay>
      <ContextMenuPrimitive.Content align="start" avoidCollisions sideOffset={sideOffset} asChild>
        <View className={cn('min-w-48 rounded-xl border border-border bg-card p-1', className)}>
          {children}
        </View>
      </ContextMenuPrimitive.Content>
    </ContextMenuPrimitive.Portal>
  );
}

export function ContextMenuGroup({
  children,
  className,
}: { children: ReactNode; className?: string }) {
  return (
    <ContextMenuPrimitive.Group asChild>
      <View className={className}>{children}</View>
    </ContextMenuPrimitive.Group>
  );
}

interface ContextMenuItemProps {
  children: ReactNode;
  onPress?: () => void;
  disabled?: boolean;
  inset?: boolean;
  className?: string;
  closeOnPress?: boolean;
}

export function ContextMenuItem({
  children,
  onPress,
  disabled,
  inset,
  className,
  closeOnPress = true,
}: ContextMenuItemProps) {
  return (
    <ContextMenuPrimitive.Item
      asChild
      onPress={onPress}
      disabled={disabled}
      closeOnPress={closeOnPress}
    >
      <Pressable
        className={cn(
          'flex-row items-center gap-2 rounded-lg px-3 py-2',
          inset && 'pl-8',
          disabled && 'opacity-50',
          className
        )}
      >
        {children}
      </Pressable>
    </ContextMenuPrimitive.Item>
  );
}

interface ContextMenuCheckboxItemProps {
  children: ReactNode;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
  closeOnPress?: boolean;
}

export function ContextMenuCheckboxItem({
  children,
  checked,
  onCheckedChange,
  disabled,
  className,
  closeOnPress = true,
}: ContextMenuCheckboxItemProps) {
  return (
    <ContextMenuPrimitive.CheckboxItem
      asChild
      checked={checked}
      onCheckedChange={onCheckedChange}
      disabled={disabled}
      closeOnPress={closeOnPress}
    >
      <Pressable
        className={cn(
          'flex-row items-center gap-2 rounded-lg py-2 pl-8 pr-3',
          disabled && 'opacity-50',
          className
        )}
      >
        <View className="absolute left-3 top-0 bottom-0 justify-center">
          <ContextMenuPrimitive.ItemIndicator asChild forceMount>
            <Text size="sm" tone={checked ? 'primary' : 'muted'}>
              {checked ? '✓' : ''}
            </Text>
          </ContextMenuPrimitive.ItemIndicator>
        </View>
        {children}
      </Pressable>
    </ContextMenuPrimitive.CheckboxItem>
  );
}

interface ContextMenuRadioGroupProps {
  children: ReactNode;
  value: string | undefined;
  onValueChange: (value: string) => void;
}

export function ContextMenuRadioGroup({
  children,
  value,
  onValueChange,
}: ContextMenuRadioGroupProps) {
  return (
    <ContextMenuPrimitive.RadioGroup value={value} onValueChange={onValueChange}>
      {children}
    </ContextMenuPrimitive.RadioGroup>
  );
}

interface ContextMenuRadioItemProps {
  children: ReactNode;
  value: string;
  disabled?: boolean;
  className?: string;
  closeOnPress?: boolean;
}

export function ContextMenuRadioItem({
  children,
  value,
  disabled,
  className,
  closeOnPress = true,
}: ContextMenuRadioItemProps) {
  return (
    <ContextMenuPrimitive.RadioItem
      asChild
      value={value}
      disabled={disabled}
      closeOnPress={closeOnPress}
    >
      <Pressable
        className={cn(
          'flex-row items-center gap-2 rounded-lg py-2 pl-8 pr-3',
          disabled && 'opacity-50',
          className
        )}
      >
        <View className="absolute left-3 top-0 bottom-0 justify-center">
          <ContextMenuPrimitive.ItemIndicator asChild forceMount>
            <Text size="sm" tone="primary">
              ●
            </Text>
          </ContextMenuPrimitive.ItemIndicator>
        </View>
        {children}
      </Pressable>
    </ContextMenuPrimitive.RadioItem>
  );
}

interface ContextMenuLabelProps {
  children: ReactNode;
  inset?: boolean;
  className?: string;
}

export function ContextMenuLabel({ children, inset, className }: ContextMenuLabelProps) {
  return (
    <ContextMenuPrimitive.Label asChild>
      <Text
        className={cn(
          'px-3 py-2 text-sm font-semibold text-foreground',
          inset && 'pl-8',
          className
        )}
      >
        {children}
      </Text>
    </ContextMenuPrimitive.Label>
  );
}

export function ContextMenuSeparator({ className }: { className?: string }) {
  return (
    <ContextMenuPrimitive.Separator asChild>
      <View className={cn('mx-1 my-1 h-px bg-border-light', className)} />
    </ContextMenuPrimitive.Separator>
  );
}

export function ContextMenuShortcut({
  children,
  className,
}: { children: ReactNode; className?: string }) {
  return (
    <Text
      className={cn('ml-auto text-xs uppercase tracking-[1.5px] text-muted-foreground', className)}
    >
      {children}
    </Text>
  );
}

export function ContextMenuSub({ children }: { children: ReactNode }) {
  return <ContextMenuPrimitive.Sub>{children}</ContextMenuPrimitive.Sub>;
}

interface ContextMenuSubTriggerProps {
  children: ReactNode;
  disabled?: boolean;
  inset?: boolean;
  className?: string;
}

export function ContextMenuSubTrigger({
  children,
  disabled,
  inset,
  className,
}: ContextMenuSubTriggerProps) {
  return (
    <ContextMenuPrimitive.SubTrigger asChild disabled={disabled}>
      <Pressable
        className={cn(
          'flex-row items-center gap-2 rounded-lg px-3 py-2',
          inset && 'pl-8',
          disabled && 'opacity-50',
          className
        )}
      >
        <View className="flex-1 flex-row items-center gap-2">{children}</View>
        <Text size="sm" tone="muted">
          ›
        </Text>
      </Pressable>
    </ContextMenuPrimitive.SubTrigger>
  );
}

interface ContextMenuSubContentProps {
  children: ReactNode;
  className?: string;
}

export function ContextMenuSubContent({ children, className }: ContextMenuSubContentProps) {
  return (
    <ContextMenuPrimitive.SubContent asChild>
      <Pressable className={cn('min-w-48 rounded-xl border border-border bg-card p-1', className)}>
        {children}
      </Pressable>
    </ContextMenuPrimitive.SubContent>
  );
}
