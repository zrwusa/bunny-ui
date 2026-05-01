import { componentClasses } from '@bunny-ui/design-tokens';
import { Slot } from '@radix-ui/react-slot';
import type { ComponentProps, ComponentPropsWithoutRef } from 'react';
import { cn } from '../internal/cn';

const c = componentClasses.listItem;

const rootClass = [
  'flex w-full items-center border bg-card text-card-foreground transition-colors',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
  'disabled:pointer-events-none disabled:bg-muted disabled:text-muted-foreground',
  c.minHeight,
  c.paddingX,
  c.paddingY,
  c.gap,
  c.radius,
  c.border,
].join(' ');

type ListItemRootElementProps = Omit<ComponentPropsWithoutRef<'div'>, 'style'>;
type ListItemSpanProps = Omit<ComponentProps<'span'>, 'style'>;

export interface ListItemRootProps extends ListItemRootElementProps {
  asChild?: boolean;
  interactive?: boolean;
}

export interface ListItemTextProps extends ListItemSpanProps {}
export interface ListItemSlotProps extends ListItemSpanProps {}

function ListItemRoot({
  className,
  asChild = false,
  interactive = false,
  ...props
}: ListItemRootProps) {
  const Comp = asChild ? Slot : 'div';
  return (
    <Comp
      data-slot="list-item"
      role={interactive ? 'button' : props.role}
      tabIndex={interactive ? 0 : props.tabIndex}
      className={cn(
        interactive && 'cursor-pointer hover:bg-accent-hover active:bg-accent-active',
        rootClass,
        className
      )}
      {...props}
    />
  );
}

function ListItemLeading({ className, ...props }: ListItemSlotProps) {
  return <span data-slot="list-item-leading" className={cn('shrink-0', className)} {...props} />;
}

function ListItemContent({ className, ...props }: ListItemSpanProps) {
  return (
    <span
      data-slot="list-item-content"
      className={cn('flex min-w-0 flex-1 flex-col', c.contentGap, className)}
      {...props}
    />
  );
}

function ListItemTitle({ className, ...props }: ListItemTextProps) {
  return (
    <span
      data-slot="list-item-title"
      className={cn('truncate font-medium', c.titleText, className)}
      {...props}
    />
  );
}

function ListItemDescription({ className, ...props }: ListItemTextProps) {
  return (
    <span
      data-slot="list-item-description"
      className={cn('text-muted-foreground', c.descriptionText, className)}
      {...props}
    />
  );
}

function ListItemTrailing({ className, ...props }: ListItemSlotProps) {
  return <span data-slot="list-item-trailing" className={cn('shrink-0', className)} {...props} />;
}

export const ListItem = Object.assign(ListItemRoot, {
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
