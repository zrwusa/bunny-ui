import { Badge, type BadgeProps, Card, Pressable, Text, View } from '@bunny-ui/native';
import { cn } from '@bunny-ui/native';
import type {
  PatternPressableAllowedProps,
  PatternTextAllowedProps,
  PatternViewAllowedProps,
} from '../internal/props';

export interface SelectableCardProps extends PatternPressableAllowedProps {
  selected?: boolean;
  disabled?: boolean;
}
export interface SelectableCardTextProps extends PatternTextAllowedProps {}
export interface SelectableCardBadgeProps extends Omit<BadgeProps, 'style' | 'textProps'> {}

function Root({ className, selected = false, disabled = false, ...props }: SelectableCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected, disabled: Boolean(disabled) }}
      disabled={disabled}
      className={cn(
        'rounded-lg',
        selected && 'border-primary bg-accent',
        disabled && 'border-border bg-muted',
        className
      )}
      {...props}
    >
      <Card
        className={cn(
          'gap-3',
          selected && 'border-primary bg-accent',
          disabled && 'border-border bg-muted'
        )}
      >
        {props.children}
      </Card>
    </Pressable>
  );
}
function Header({ className, ...props }: PatternViewAllowedProps) {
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
function Indicator({ className, ...props }: PatternViewAllowedProps) {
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
