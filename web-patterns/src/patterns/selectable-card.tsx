import { Badge, type BadgeProps, Card, Div, P, Span } from '@bunny-ui/web';
import { cn } from '@bunny-ui/web';
import type { PatternElementAllowedProps, PatternInteractiveAllowedProps } from '../internal/props';

export interface SelectableCardProps extends PatternInteractiveAllowedProps {
  selected?: boolean;
  disabled?: boolean;
}
export interface SelectableCardTitleProps extends PatternElementAllowedProps {}
export interface SelectableCardDescriptionProps extends PatternElementAllowedProps {}
export interface SelectableCardBadgeProps extends Omit<BadgeProps, 'style'> {}

function Root({
  className,
  selected = false,
  disabled = false,
  role,
  tabIndex,
  ...props
}: SelectableCardProps) {
  return (
    <Card
      role={role ?? 'button'}
      aria-pressed={selected}
      aria-disabled={disabled}
      tabIndex={disabled ? -1 : (tabIndex ?? 0)}
      className={cn(
        'cursor-pointer gap-3 transition-colors duration-base ease-standard',
        'hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        selected && 'border-primary bg-accent text-accent-foreground',
        disabled && 'cursor-not-allowed border-border bg-muted text-muted-foreground',
        className
      )}
      {...props}
    />
  );
}
function Header({ className, ...props }: PatternElementAllowedProps) {
  return <Div className={cn('flex items-start justify-between gap-3', className)} {...props} />;
}
function Title({ className, ...props }: SelectableCardTitleProps) {
  return (
    <Span
      className={cn('font-heading text-base font-semibold text-current', className)}
      {...props}
    />
  );
}
function Description({ className, ...props }: SelectableCardDescriptionProps) {
  return <P className={cn('text-sm text-muted-foreground', className)} {...props} />;
}
function BadgeSlot({ variant = 'secondary', ...props }: SelectableCardBadgeProps) {
  return <Badge variant={variant} {...props} />;
}
function Indicator({ className, ...props }: PatternElementAllowedProps) {
  return (
    <Span
      aria-hidden="true"
      className={cn('size-3 rounded-full bg-current', className)}
      {...props}
    />
  );
}

export const SelectableCard = Object.assign(Root, {
  Header,
  Title,
  Description,
  Badge: BadgeSlot,
  Indicator,
});
