import { elevation } from '@bunny-ui/design-tokens';
import * as AccordionPrimitive from '@rn-primitives/accordion';
import * as React from 'react';
import { StyleSheet, type ViewProps } from 'react-native';
import { cn } from '../internal/cn';
import { View } from '../primitives';
import { Text } from './text';

const DEFAULT_ITEM_VALUE = 'default';

export interface AccordionProps
  extends Omit<
    React.ComponentProps<typeof AccordionPrimitive.Root>,
    'children' | 'type' | 'defaultValue' | 'value' | 'onValueChange'
  > {
  children?: React.ReactNode;
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  itemValue?: string;
}

export interface AccordionComponent
  extends React.ForwardRefExoticComponent<
    AccordionProps & React.RefAttributes<React.ElementRef<typeof AccordionPrimitive.Root>>
  > {
  Item: typeof AccordionItem;
  Trigger: typeof AccordionTrigger;
  Content: typeof AccordionContent;
}

const Accordion = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Root>,
  AccordionProps
>(
  (
    {
      children,
      defaultOpen = false,
      open,
      onOpenChange,
      itemValue = DEFAULT_ITEM_VALUE,
      className,
      style,
      ...props
    },
    ref
  ) => {
    const controlledValue = open === undefined ? undefined : open ? itemValue : undefined;
    const defaultValue = defaultOpen ? itemValue : undefined;

    return (
      <AccordionPrimitive.Root
        ref={ref}
        type="single"
        collapsible
        value={controlledValue}
        defaultValue={defaultValue}
        onValueChange={(value) => onOpenChange?.(value === itemValue)}
        className={cn('overflow-hidden rounded-2xl border border-border bg-card', className)}
        style={StyleSheet.flatten([elevation[1].native, style])}
        {...props}
      >
        <AccordionPrimitive.Item value={itemValue}>{children}</AccordionPrimitive.Item>
      </AccordionPrimitive.Root>
    );
  }
);
Accordion.displayName = 'Accordion';

export interface AccordionItemProps extends ViewProps {}
export const AccordionItem = React.forwardRef<React.ElementRef<typeof View>, AccordionItemProps>(
  ({ className, ...props }, ref) => <View ref={ref} className={className} {...props} />
);
AccordionItem.displayName = 'AccordionItem';

export interface AccordionTriggerProps
  extends Omit<React.ComponentProps<typeof AccordionPrimitive.Trigger>, 'children'> {
  children?: React.ReactNode;
  chevronClassName?: string;
}

export const AccordionTrigger = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Trigger>,
  AccordionTriggerProps
>(({ children, className, chevronClassName, ...props }, ref) => {
  const { isExpanded } = AccordionPrimitive.useItemContext();

  return (
    <AccordionPrimitive.Header>
      <AccordionPrimitive.Trigger
        ref={ref}
        className={cn('flex-row items-center justify-between bg-muted px-4 py-3.5', className)}
        {...props}
      >
        <View className="flex-1 flex-row items-center gap-2">{children}</View>
        <Text className={cn('shrink-0', chevronClassName)} size="xs" tone="muted">
          {isExpanded ? '▲' : '▼'}
        </Text>
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
});
AccordionTrigger.displayName = 'AccordionTrigger';

export interface AccordionContentProps
  extends React.ComponentProps<typeof AccordionPrimitive.Content> {}
export const AccordionContent = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Content>,
  AccordionContentProps
>(({ children, className, ...props }, ref) => (
  <AccordionPrimitive.Content
    ref={ref}
    className={cn('border-t border-border-light p-4', className)}
    {...props}
  >
    {children}
  </AccordionPrimitive.Content>
));
AccordionContent.displayName = 'AccordionContent';

Object.assign(Accordion, {
  Item: AccordionItem,
  Trigger: AccordionTrigger,
  Content: AccordionContent,
});

const AccordionWithParts = Accordion as AccordionComponent;

export { AccordionWithParts as Accordion };
