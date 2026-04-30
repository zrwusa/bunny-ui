import * as MenubarPrimitive from '@rn-primitives/menubar';
import type { ReactNode } from 'react';
import { useState } from 'react';
import { cn } from '../internal/cn';
import { Pressable, View } from '../primitives';
import { Text } from './text';

interface MenubarProps {
  children: ReactNode;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string | undefined) => void;
  className?: string;
}

export function Menubar({ children, value, defaultValue, onValueChange, className }: MenubarProps) {
  const [internalValue, setInternalValue] = useState<string | undefined>(defaultValue);
  const currentValue = value ?? internalValue;

  const handleValueChange = (nextValue: string | undefined) => {
    if (value === undefined) {
      setInternalValue(nextValue);
    }
    onValueChange?.(nextValue);
  };

  return (
    <MenubarPrimitive.Root value={currentValue} onValueChange={handleValueChange} asChild>
      <View
        className={cn(
          'flex-row items-center gap-1 rounded-xl border border-border bg-card p-1',
          className
        )}
      >
        {children}
      </View>
    </MenubarPrimitive.Root>
  );
}

interface MenubarMenuProps {
  children: ReactNode;
  value: string;
}

export function MenubarMenu({ children, value }: MenubarMenuProps) {
  return <MenubarPrimitive.Menu value={value}>{children}</MenubarPrimitive.Menu>;
}

export function MenubarGroup({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <MenubarPrimitive.Group asChild>
      <View className={className}>{children}</View>
    </MenubarPrimitive.Group>
  );
}

export function MenubarPortal({ children }: { children: ReactNode }) {
  return <MenubarPrimitive.Portal>{children}</MenubarPrimitive.Portal>;
}

interface MenubarTriggerProps {
  children: ReactNode;
  disabled?: boolean;
  className?: string;
}

export function MenubarTrigger({ children, disabled, className }: MenubarTriggerProps) {
  return (
    <MenubarPrimitive.Trigger asChild disabled={disabled}>
      <Pressable className={cn('rounded-lg px-3 py-2', disabled && 'opacity-50', className)}>
        {children}
      </Pressable>
    </MenubarPrimitive.Trigger>
  );
}

interface MenubarContentProps {
  children: ReactNode;
  className?: string;
  sideOffset?: number;
}

export function MenubarContent({ children, className, sideOffset = 8 }: MenubarContentProps) {
  return (
    <MenubarPrimitive.Portal>
      <MenubarPrimitive.Overlay asChild>
        <Pressable className="absolute inset-0" />
      </MenubarPrimitive.Overlay>
      <MenubarPrimitive.Content align="start" avoidCollisions sideOffset={sideOffset} asChild>
        <View className={cn('min-w-48 rounded-xl border border-border bg-card p-1', className)}>
          {children}
        </View>
      </MenubarPrimitive.Content>
    </MenubarPrimitive.Portal>
  );
}

interface MenubarItemProps {
  children: ReactNode;
  onPress?: () => void;
  disabled?: boolean;
  inset?: boolean;
  className?: string;
  closeOnPress?: boolean;
}

export function MenubarItem({
  children,
  onPress,
  disabled,
  inset,
  className,
  closeOnPress = true,
}: MenubarItemProps) {
  return (
    <MenubarPrimitive.Item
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
    </MenubarPrimitive.Item>
  );
}

interface MenubarCheckboxItemProps {
  children: ReactNode;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
  closeOnPress?: boolean;
}

export function MenubarCheckboxItem({
  children,
  checked,
  onCheckedChange,
  disabled,
  className,
  closeOnPress = true,
}: MenubarCheckboxItemProps) {
  return (
    <MenubarPrimitive.CheckboxItem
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
          <MenubarPrimitive.ItemIndicator asChild forceMount>
            <Text size="sm" tone={checked ? 'primary' : 'muted'}>
              {checked ? '✓' : ''}
            </Text>
          </MenubarPrimitive.ItemIndicator>
        </View>
        {children}
      </Pressable>
    </MenubarPrimitive.CheckboxItem>
  );
}

interface MenubarRadioGroupProps {
  children: ReactNode;
  value: string | undefined;
  onValueChange: (value: string) => void;
}

export function MenubarRadioGroup({ children, value, onValueChange }: MenubarRadioGroupProps) {
  return (
    <MenubarPrimitive.RadioGroup value={value} onValueChange={onValueChange}>
      {children}
    </MenubarPrimitive.RadioGroup>
  );
}

interface MenubarRadioItemProps {
  children: ReactNode;
  value: string;
  disabled?: boolean;
  className?: string;
  closeOnPress?: boolean;
}

export function MenubarRadioItem({
  children,
  value,
  disabled,
  className,
  closeOnPress = true,
}: MenubarRadioItemProps) {
  return (
    <MenubarPrimitive.RadioItem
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
          <MenubarPrimitive.ItemIndicator asChild forceMount>
            <Text size="sm" tone="primary">
              ●
            </Text>
          </MenubarPrimitive.ItemIndicator>
        </View>
        {children}
      </Pressable>
    </MenubarPrimitive.RadioItem>
  );
}

interface MenubarLabelProps {
  children: ReactNode;
  inset?: boolean;
  className?: string;
}

export function MenubarLabel({ children, inset, className }: MenubarLabelProps) {
  return (
    <MenubarPrimitive.Label asChild>
      <Text
        className={cn(
          'px-3 py-2 text-sm font-semibold text-foreground',
          inset && 'pl-8',
          className
        )}
      >
        {children}
      </Text>
    </MenubarPrimitive.Label>
  );
}

export function MenubarSeparator({ className }: { className?: string }) {
  return (
    <MenubarPrimitive.Separator asChild>
      <View className={cn('mx-1 my-1 h-px bg-border-light', className)} />
    </MenubarPrimitive.Separator>
  );
}

export function MenubarShortcut({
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

export function MenubarSub({ children }: { children: ReactNode }) {
  return <MenubarPrimitive.Sub>{children}</MenubarPrimitive.Sub>;
}

interface MenubarSubTriggerProps {
  children: ReactNode;
  disabled?: boolean;
  inset?: boolean;
  className?: string;
}

export function MenubarSubTrigger({
  children,
  disabled,
  inset,
  className,
}: MenubarSubTriggerProps) {
  return (
    <MenubarPrimitive.SubTrigger asChild disabled={disabled}>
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
    </MenubarPrimitive.SubTrigger>
  );
}

interface MenubarSubContentProps {
  children: ReactNode;
  className?: string;
}

export function MenubarSubContent({ children, className }: MenubarSubContentProps) {
  return (
    <MenubarPrimitive.SubContent asChild>
      <View className={cn('min-w-48 rounded-xl border border-border bg-card p-1', className)}>
        {children}
      </View>
    </MenubarPrimitive.SubContent>
  );
}
