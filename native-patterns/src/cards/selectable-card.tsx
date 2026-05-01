import { Badge, type BadgeProps, Card, Pressable, Text, View } from '@bunny-ui/native';
import { cn } from '@bunny-ui/native';
import type React from 'react';
import type {
  PatternPressableAllowedProps,
  PatternTextAllowedProps,
  PatternViewAllowedProps,
} from '../internal/props';

export interface SelectableCardProps extends PatternPressableAllowedProps {
  selected?: boolean;
  disabled?: boolean;
  title?: React.ReactNode;
  description?: React.ReactNode;
  badge?: React.ReactNode;
}
export interface SelectableCardHeaderProps extends PatternViewAllowedProps {}
export interface SelectableCardTextProps extends PatternTextAllowedProps {}
export interface SelectableCardContentProps extends PatternViewAllowedProps {}
export interface SelectableCardBadgeProps extends Omit<BadgeProps, 'style' | 'textProps'> {}

function SelectableCardRoot({
  className,
  selected = false,
  disabled = false,
  title,
  description,
  badge,
  children,
  ...props
}: SelectableCardProps) {
  const hasComposedHeader = title != null || description != null || badge != null;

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
        {hasComposedHeader ? (
          <SelectableCardHeader>
            <View className="flex-1 gap-1">
              {title != null ? <SelectableCardTitle>{title}</SelectableCardTitle> : null}
              {description != null ? (
                <SelectableCardDescription>{description}</SelectableCardDescription>
              ) : null}
            </View>
            {badge != null ? <SelectableCardBadge>{badge}</SelectableCardBadge> : null}
          </SelectableCardHeader>
        ) : null}
        {children != null ? <SelectableCardContent>{children}</SelectableCardContent> : null}
      </Card>
    </Pressable>
  );
}
function SelectableCardHeader({ className, ...props }: SelectableCardHeaderProps) {
  return (
    <View className={cn('flex-row items-start justify-between gap-3', className)} {...props} />
  );
}
function SelectableCardTitle({ className, ...props }: SelectableCardTextProps) {
  return (
    <Text
      className={cn('font-heading text-base font-semibold text-card-foreground', className)}
      {...props}
    />
  );
}
function SelectableCardDescription({ className, ...props }: SelectableCardTextProps) {
  return <Text className={cn('font-body text-sm text-muted-foreground', className)} {...props} />;
}
function SelectableCardContent({ className, ...props }: SelectableCardContentProps) {
  return <View className={cn('gap-2', className)} {...props} />;
}
function SelectableCardBadge({ variant = 'secondary', ...props }: SelectableCardBadgeProps) {
  return <Badge variant={variant} {...props} />;
}
function SelectableCardIndicator({ className, ...props }: PatternViewAllowedProps) {
  return (
    <View aria-hidden className={cn('size-3 rounded-full bg-current', className)} {...props} />
  );
}

export const SelectableCard = Object.assign(SelectableCardRoot, {
  Header: SelectableCardHeader,
  Title: SelectableCardTitle,
  Description: SelectableCardDescription,
  Content: SelectableCardContent,
  Badge: SelectableCardBadge,
  Indicator: SelectableCardIndicator,
});
