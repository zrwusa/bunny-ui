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

function ListItemRoot({ className, ...props }: ListItemRootProps) {
  return <View className={cn(rootClass, className)} {...props} />;
}

function ListItemButton({ className, ...props }: ListItemPressableProps) {
  return <Pressable className={cn(rootClass, 'active:bg-accent-active', className)} {...props} />;
}

function ListItemLeading({ className, ...props }: ListItemViewProps) {
  return <View className={cn('shrink-0', className)} {...props} />;
}

function ListItemContent({ className, ...props }: ListItemViewProps) {
  return <View className={cn('min-w-0 flex-1', c.contentGap, className)} {...props} />;
}

function ListItemTitle({ className, ...props }: ListItemTextProps) {
  return (
    <Text
      className={cn('font-body font-medium text-card-foreground', c.titleText, className)}
      {...props}
    />
  );
}

function ListItemDescription({ className, ...props }: ListItemTextProps) {
  return (
    <Text
      className={cn('font-body text-muted-foreground', c.descriptionText, className)}
      {...props}
    />
  );
}

function ListItemTrailing({ className, ...props }: ListItemViewProps) {
  return <View className={cn('shrink-0', className)} {...props} />;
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
