import * as DropdownMenuPrimitive from '@rn-primitives/dropdown-menu';
import type { ReactNode } from 'react';
import { cn } from '../internal/cn';
import { Pressable, View } from '../primitives';
import { Text } from './text';

interface DropdownMenuProps {
  children: ReactNode;
  onOpenChange?: (open: boolean) => void;
}

export function DropdownMenu({ children, onOpenChange }: DropdownMenuProps) {
  return (
    <DropdownMenuPrimitive.Root onOpenChange={onOpenChange}>{children}</DropdownMenuPrimitive.Root>
  );
}

export function DropdownMenuPortal({ children }: { children: ReactNode }) {
  return <DropdownMenuPrimitive.Portal>{children}</DropdownMenuPrimitive.Portal>;
}

export function DropdownMenuGroup({
  children,
  className,
}: { children: ReactNode; className?: string }) {
  return (
    <DropdownMenuPrimitive.Group asChild>
      <View className={className}>{children}</View>
    </DropdownMenuPrimitive.Group>
  );
}

interface DropdownMenuTriggerProps {
  children: ReactNode;
  className?: string;
}

export function DropdownMenuTrigger({ children, className }: DropdownMenuTriggerProps) {
  return (
    <DropdownMenuPrimitive.Trigger asChild>
      <Pressable className={className}>{children}</Pressable>
    </DropdownMenuPrimitive.Trigger>
  );
}

interface DropdownMenuContentProps {
  children: ReactNode;
  className?: string;
  sideOffset?: number;
}

export function DropdownMenuContent({
  children,
  className,
  sideOffset = 8,
}: DropdownMenuContentProps) {
  return (
    <DropdownMenuPrimitive.Portal>
      <DropdownMenuPrimitive.Overlay asChild>
        <Pressable className="absolute inset-0" />
      </DropdownMenuPrimitive.Overlay>
      <DropdownMenuPrimitive.Content align="start" avoidCollisions sideOffset={sideOffset} asChild>
        <View className={cn('min-w-48 rounded-xl border border-border bg-card p-1', className)}>
          {children}
        </View>
      </DropdownMenuPrimitive.Content>
    </DropdownMenuPrimitive.Portal>
  );
}

interface DropdownMenuItemProps {
  children: ReactNode;
  onPress?: () => void;
  disabled?: boolean;
  inset?: boolean;
  className?: string;
  closeOnPress?: boolean;
}

export function DropdownMenuItem({
  children,
  onPress,
  disabled,
  inset,
  className,
  closeOnPress = true,
}: DropdownMenuItemProps) {
  return (
    <DropdownMenuPrimitive.Item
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
    </DropdownMenuPrimitive.Item>
  );
}

interface DropdownMenuCheckboxItemProps {
  children: ReactNode;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
  closeOnPress?: boolean;
}

export function DropdownMenuCheckboxItem({
  children,
  checked,
  onCheckedChange,
  disabled,
  className,
  closeOnPress = true,
}: DropdownMenuCheckboxItemProps) {
  return (
    <DropdownMenuPrimitive.CheckboxItem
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
          <DropdownMenuPrimitive.ItemIndicator asChild forceMount>
            <Text size="sm" tone={checked ? 'primary' : 'muted'}>
              {checked ? '✓' : ''}
            </Text>
          </DropdownMenuPrimitive.ItemIndicator>
        </View>
        {children}
      </Pressable>
    </DropdownMenuPrimitive.CheckboxItem>
  );
}

interface DropdownMenuRadioGroupProps {
  children: ReactNode;
  value: string | undefined;
  onValueChange: (value: string) => void;
}

export function DropdownMenuRadioGroup({
  children,
  value,
  onValueChange,
}: DropdownMenuRadioGroupProps) {
  return (
    <DropdownMenuPrimitive.RadioGroup value={value} onValueChange={onValueChange}>
      {children}
    </DropdownMenuPrimitive.RadioGroup>
  );
}

interface DropdownMenuRadioItemProps {
  children: ReactNode;
  value: string;
  disabled?: boolean;
  className?: string;
  closeOnPress?: boolean;
}

export function DropdownMenuRadioItem({
  children,
  value,
  disabled,
  className,
  closeOnPress = true,
}: DropdownMenuRadioItemProps) {
  return (
    <DropdownMenuPrimitive.RadioItem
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
          <DropdownMenuPrimitive.ItemIndicator asChild forceMount>
            <Text size="sm" tone="primary">
              ●
            </Text>
          </DropdownMenuPrimitive.ItemIndicator>
        </View>
        {children}
      </Pressable>
    </DropdownMenuPrimitive.RadioItem>
  );
}

interface DropdownMenuLabelProps {
  children: ReactNode;
  inset?: boolean;
  className?: string;
}

export function DropdownMenuLabel({ children, inset, className }: DropdownMenuLabelProps) {
  return (
    <DropdownMenuPrimitive.Label asChild>
      <Text
        className={cn(
          'px-3 py-2 text-sm font-semibold text-foreground',
          inset && 'pl-8',
          className
        )}
      >
        {children}
      </Text>
    </DropdownMenuPrimitive.Label>
  );
}

export function DropdownMenuSeparator({ className }: { className?: string }) {
  return (
    <DropdownMenuPrimitive.Separator asChild>
      <View className={cn('mx-1 my-1 h-px bg-border-light', className)} />
    </DropdownMenuPrimitive.Separator>
  );
}

export function DropdownMenuShortcut({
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

export function DropdownMenuSub({ children }: { children: ReactNode }) {
  return <DropdownMenuPrimitive.Sub>{children}</DropdownMenuPrimitive.Sub>;
}

interface DropdownMenuSubTriggerProps {
  children: ReactNode;
  disabled?: boolean;
  inset?: boolean;
  className?: string;
}

export function DropdownMenuSubTrigger({
  children,
  disabled,
  inset,
  className,
}: DropdownMenuSubTriggerProps) {
  return (
    <DropdownMenuPrimitive.SubTrigger asChild disabled={disabled}>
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
    </DropdownMenuPrimitive.SubTrigger>
  );
}

interface DropdownMenuSubContentProps {
  children: ReactNode;
  className?: string;
}

export function DropdownMenuSubContent({ children, className }: DropdownMenuSubContentProps) {
  return (
    <DropdownMenuPrimitive.SubContent asChild>
      <Pressable className={cn('min-w-48 rounded-xl border border-border bg-card p-1', className)}>
        {children}
      </Pressable>
    </DropdownMenuPrimitive.SubContent>
  );
}
