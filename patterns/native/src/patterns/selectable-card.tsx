import { Badge, type BadgeProps, Card, Pressable, Text, View } from '@bunny-ui/ui-native';
import { cn } from '@bunny-ui/ui-native';
import type { ReactNode } from 'react';
import type { PressableProps, TextProps, ViewProps } from 'react-native';

export interface SelectableCardProps extends PressableProps {
  children?: ReactNode;
  selected?: boolean;
  disabled?: boolean;
}
type SelectableCardTextAllowedProps = Pick<
  TextProps,
  'accessibilityLabel' | 'accessible' | 'ellipsizeMode' | 'numberOfLines' | 'testID'
>;

export interface SelectableCardTextProps extends SelectableCardTextAllowedProps {
  children?: ReactNode;
  className?: string;
}
export interface SelectableCardBadgeProps extends BadgeProps {}

function Root({ className, selected = false, disabled = false, ...props }: SelectableCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected, disabled: Boolean(disabled) }}
      disabled={disabled}
      className={cn(
        'rounded-lg',
        selected && 'border-primary bg-primary-subtle',
        disabled && 'border-border bg-muted',
        className
      )}
      {...props}
    >
      <Card
        className={cn(
          'gap-3',
          selected && 'border-primary bg-primary-subtle',
          disabled && 'border-border bg-muted'
        )}
      >
        {props.children}
      </Card>
    </Pressable>
  );
}
function Header({ className, ...props }: ViewProps) {
  return (
    <View className={cn('flex-row items-start justify-between gap-3', className)} {...props} />
  );
}
function Title({ className, ...props }: SelectableCardTextProps) {
  return (
    <Text
      className={cn('font-heading text-base font-semibold text-card-foreground', className)}
      {...props}
    />
  );
}
function Description({ className, ...props }: SelectableCardTextProps) {
  return <Text className={cn('font-body text-sm text-muted-foreground', className)} {...props} />;
}
function BadgeSlot({ variant = 'secondary', ...props }: SelectableCardBadgeProps) {
  return <Badge variant={variant} {...props} />;
}
function Indicator({ className, ...props }: ViewProps) {
  return (
    <View aria-hidden className={cn('size-3 rounded-full bg-current', className)} {...props} />
  );
}

export const SelectableCard = Object.assign(Root, {
  Header,
  Title,
  Description,
  Badge: BadgeSlot,
  Indicator,
});
