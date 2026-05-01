import { Badge, type BadgeProps, Card, Div, P, Span } from '@bunny-ui/web';
import { cn } from '@bunny-ui/web';
import type { ReactNode } from 'react';
import type { PatternElementAllowedProps, PatternInteractiveAllowedProps } from '../internal/props';

export interface SelectableCardProps extends Omit<PatternInteractiveAllowedProps, 'title'> {
  selected?: boolean;
  disabled?: boolean;
  title?: ReactNode;
  description?: ReactNode;
  badge?: ReactNode;
}
export interface SelectableCardHeaderProps extends PatternElementAllowedProps {}
export interface SelectableCardTitleProps extends PatternElementAllowedProps {}
export interface SelectableCardDescriptionProps extends PatternElementAllowedProps {}
export interface SelectableCardContentProps extends PatternElementAllowedProps {}
export interface SelectableCardBadgeProps extends Omit<BadgeProps, 'style'> {}

function SelectableCardRoot({
  className,
  selected = false,
  disabled = false,
  role,
  tabIndex,
  title,
  description,
  badge,
  children,
  ...props
}: SelectableCardProps) {
  const hasComposedHeader = title != null || description != null || badge != null;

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
    >
      {hasComposedHeader ? (
        <SelectableCardHeader>
          <Div className="flex flex-col gap-1">
            {title != null ? <SelectableCardTitle>{title}</SelectableCardTitle> : null}
            {description != null ? (
              <SelectableCardDescription>{description}</SelectableCardDescription>
            ) : null}
          </Div>
          {badge != null ? <SelectableCardBadge>{badge}</SelectableCardBadge> : null}
        </SelectableCardHeader>
      ) : null}
      {children != null ? <SelectableCardContent>{children}</SelectableCardContent> : null}
    </Card>
  );
}
function SelectableCardHeader({ className, ...props }: SelectableCardHeaderProps) {
  return <Div className={cn('flex items-start justify-between gap-3', className)} {...props} />;
}
function SelectableCardTitle({ className, ...props }: SelectableCardTitleProps) {
  return (
    <Span
      className={cn('font-heading text-base font-semibold text-current', className)}
      {...props}
    />
  );
}
function SelectableCardDescription({ className, ...props }: SelectableCardDescriptionProps) {
  return <P className={cn('text-sm text-muted-foreground', className)} {...props} />;
}
function SelectableCardContent({ className, ...props }: SelectableCardContentProps) {
  return <Div className={cn('flex flex-col gap-2', className)} {...props} />;
}
function SelectableCardBadge({ variant = 'secondary', ...props }: SelectableCardBadgeProps) {
  return <Badge variant={variant} {...props} />;
}
function SelectableCardIndicator({ className, ...props }: PatternElementAllowedProps) {
  return (
    <Span
      aria-hidden="true"
      className={cn('size-3 rounded-full bg-current', className)}
      {...props}
    />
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
