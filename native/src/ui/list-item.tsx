import { componentClasses } from '@bunny-ui/design-tokens';
import type { ReactNode } from 'react';
import type { PressableProps, TextProps, ViewProps } from 'react-native';
import { cn } from '../internal/cn';
import { Pressable, Text, View } from '../primitives';

const c = componentClasses.listItem;

const rootClass = [
  'w-full flex-row items-center border bg-card',
  c.minHeight,
  c.paddingX,
  c.paddingY,
  c.gap,
  c.radius,
  c.border,
].join(' ');

type ListItemViewProps = Omit<ViewProps, 'style'>;
type ListItemButtonProps = Omit<PressableProps, 'style'>;

export interface ListItemRootProps extends ListItemViewProps {
  children?: ReactNode;
}

export interface ListItemPressableProps extends ListItemButtonProps {
  children?: ReactNode;
}

export interface ListItemTextProps extends Omit<TextProps, 'style'> {
  children?: ReactNode;
}
export interface ListItemSlotProps extends ListItemViewProps {}
export interface ListItemContentProps extends ListItemViewProps {}

function ListItemRoot({ className, ...props }: ListItemRootProps) {
  return <View data-slot="list-item" className={cn(rootClass, className)} {...props} />;
}

function ListItemButton({ className, ...props }: ListItemPressableProps) {
  return (
    <Pressable
      data-slot="list-item"
      accessibilityRole="button"
      className={cn(rootClass, 'active:bg-accent-active', className)}
      {...props}
    />
  );
}

function ListItemLeading({ className, ...props }: ListItemSlotProps) {
  return <View data-slot="list-item-leading" className={cn('shrink-0', className)} {...props} />;
}

function ListItemContent({ className, ...props }: ListItemContentProps) {
  return (
    <View
      data-slot="list-item-content"
      className={cn('min-w-0 flex-1', c.contentGap, className)}
      {...props}
    />
  );
}

function ListItemTitle({ className, ...props }: ListItemTextProps) {
  return (
    <Text
      data-slot="list-item-title"
      className={cn('font-body font-medium text-card-foreground', c.titleText, className)}
      {...props}
    />
  );
}

function ListItemDescription({ className, ...props }: ListItemTextProps) {
  return (
    <Text
      data-slot="list-item-description"
      className={cn('font-body text-muted-foreground', c.descriptionText, className)}
      {...props}
    />
  );
}

function ListItemTrailing({ className, ...props }: ListItemSlotProps) {
  return <View data-slot="list-item-trailing" className={cn('shrink-0', className)} {...props} />;
}

export const ListItem = Object.assign(ListItemRoot, {
  Button: ListItemButton,
  Leading: ListItemLeading,
  Content: ListItemContent,
  Title: ListItemTitle,
  Description: ListItemDescription,
  Trailing: ListItemTrailing,
});

export type ListItemProps = ListItemRootProps;
export type ListItemTitleProps = ListItemTextProps;
export type ListItemDescriptionProps = ListItemTextProps;
export type ListItemSlotComponentProps = ListItemSlotProps;
