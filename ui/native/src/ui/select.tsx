import * as SelectPrimitive from '@rn-primitives/select';
import * as React from 'react';
import { cn } from '../internal/cn';
import { Pressable, TouchableOpacity, View } from '../primitives';
import { Text } from './text';

const Select = SelectPrimitive.Root;
const SelectGroup = SelectPrimitive.Group;
const SelectValue = SelectPrimitive.Value;

interface SelectTriggerProps extends Omit<SelectPrimitive.TriggerProps, 'children'> {
  className?: string;
  children?: React.ReactNode;
}

const SelectTrigger = React.forwardRef<SelectPrimitive.TriggerRef, SelectTriggerProps>(
  ({ className, children, ...props }, ref) => (
    <SelectPrimitive.Trigger ref={ref} asChild {...props}>
      <TouchableOpacity
        className={cn(
          'min-h-12 flex-row items-center justify-between rounded-xl border border-border bg-card px-4 py-3',
          className
        )}
      >
        <View className="flex-1">{children as React.ReactNode}</View>
        <Text tone="muted">⌄</Text>
      </TouchableOpacity>
    </SelectPrimitive.Trigger>
  )
);
SelectTrigger.displayName = 'SelectTrigger';

interface SelectContentProps extends SelectPrimitive.ContentProps {
  className?: string;
  overlayClassName?: string;
}

const SelectContent = React.forwardRef<SelectPrimitive.ContentRef, SelectContentProps>(
  ({ className, overlayClassName, children, sideOffset = 8, ...props }, ref) => (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Overlay asChild closeOnPress>
        <Pressable className={cn('absolute inset-0', overlayClassName)} />
      </SelectPrimitive.Overlay>
      <SelectPrimitive.Content
        ref={ref}
        align="start"
        avoidCollisions
        sideOffset={sideOffset}
        asChild
        {...props}
      >
        <View
          className={cn(
            'min-w-48 overflow-hidden rounded-xl border border-border bg-card p-1',
            className
          )}
        >
          {children}
        </View>
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  )
);
SelectContent.displayName = 'SelectContent';

interface SelectLabelProps extends SelectPrimitive.LabelProps {
  className?: string;
}

const SelectLabel = React.forwardRef<SelectPrimitive.LabelRef, SelectLabelProps>(
  ({ className, ...props }, ref) => (
    <SelectPrimitive.Label ref={ref} asChild {...props}>
      <Text className={cn('px-3 py-2', className)} size="sm" weight="semibold" />
    </SelectPrimitive.Label>
  )
);
SelectLabel.displayName = 'SelectLabel';

interface SelectItemProps extends Omit<SelectPrimitive.ItemProps, 'children'> {
  className?: string;
  indicatorClassName?: string;
  textClassName?: string;
  children?: React.ReactNode;
}

const SelectItem = React.forwardRef<SelectPrimitive.ItemRef, SelectItemProps>(
  ({ className, indicatorClassName, textClassName, children, ...props }, ref) => (
    <SelectPrimitive.Item ref={ref} asChild closeOnPress {...props}>
      <TouchableOpacity className={cn('relative rounded-lg px-3 py-3', className)}>
        <View className="absolute left-3 top-0 bottom-0 justify-center">
          <SelectPrimitive.ItemIndicator asChild forceMount>
            <Text className={indicatorClassName} size="sm" tone="primary">
              ✓
            </Text>
          </SelectPrimitive.ItemIndicator>
        </View>
        <Text className={cn('pl-5', textClassName)} size="sm">
          {children as React.ReactNode}
        </Text>
      </TouchableOpacity>
    </SelectPrimitive.Item>
  )
);
SelectItem.displayName = 'SelectItem';

interface SelectSeparatorProps extends SelectPrimitive.SeparatorProps {
  className?: string;
}

const SelectSeparator = React.forwardRef<SelectPrimitive.SeparatorRef, SelectSeparatorProps>(
  ({ className, ...props }, ref) => (
    <SelectPrimitive.Separator ref={ref} asChild decorative {...props}>
      <View className={cn('mx-1 my-1 h-px bg-border-light', className)} />
    </SelectPrimitive.Separator>
  )
);
SelectSeparator.displayName = 'SelectSeparator';

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
};
