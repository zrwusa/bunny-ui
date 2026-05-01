import { Badge, type BadgeProps, Card, Div, P, Span } from '@bunny-ui/web';
import { cn } from '@bunny-ui/web';
import type { ReactNode } from 'react';
import type { PatternElementAllowedProps } from '../internal/props';

export interface SummaryCardProps extends Omit<PatternElementAllowedProps, 'title'> {
  title?: ReactNode;
  description?: ReactNode;
  meta?: ReactNode;
  action?: ReactNode;
}
export interface SummaryCardHeaderProps extends PatternElementAllowedProps {}
export interface SummaryCardTitleProps extends PatternElementAllowedProps {}
export interface SummaryCardDescriptionProps extends PatternElementAllowedProps {}
export interface SummaryCardSectionProps extends PatternElementAllowedProps {}
export interface SummaryCardActionsProps extends PatternElementAllowedProps {}
export interface SummaryCardTagProps extends Omit<BadgeProps, 'style'> {}

function SummaryCardRoot({
  title,
  description,
  meta,
  action,
  children,
  className,
  ...props
}: SummaryCardProps) {
  const hasComposedHeader = title != null || description != null || meta != null || action != null;

  return (
    <Card className={cn('gap-4', className)} {...props}>
      {hasComposedHeader ? (
        <SummaryCardHeader>
          <Div className="flex flex-col gap-2">
            {title != null ? <SummaryCardTitle>{title}</SummaryCardTitle> : null}
            {description != null ? (
              <SummaryCardDescription>{description}</SummaryCardDescription>
            ) : null}
            {meta != null ? <SummaryCardMeta>{meta}</SummaryCardMeta> : null}
          </Div>
          {action != null ? <SummaryCardActions>{action}</SummaryCardActions> : null}
        </SummaryCardHeader>
      ) : null}
      {children}
    </Card>
  );
}
function SummaryCardHeader({ className, ...props }: SummaryCardHeaderProps) {
  return <Div className={cn('flex items-start justify-between gap-3', className)} {...props} />;
}
function SummaryCardTitle({ className, ...props }: SummaryCardTitleProps) {
  return (
    <Span
      className={cn('font-heading text-base font-semibold text-card-foreground', className)}
      {...props}
    />
  );
}
function SummaryCardDescription({ className, ...props }: SummaryCardDescriptionProps) {
  return <P className={cn('text-sm text-muted-foreground', className)} {...props} />;
}
function SummaryCardSection({ className, ...props }: SummaryCardSectionProps) {
  return <Div className={cn('flex flex-col gap-2', className)} {...props} />;
}
function SummaryCardActions({ className, ...props }: SummaryCardActionsProps) {
  return <Div className={cn('flex flex-wrap items-center gap-2', className)} {...props} />;
}
function SummaryCardTags({ className, ...props }: PatternElementAllowedProps) {
  return <Div className={cn('flex flex-wrap gap-2', className)} {...props} />;
}
function SummaryCardTag({ variant = 'secondary', ...props }: SummaryCardTagProps) {
  return <Badge variant={variant} {...props} />;
}
function SummaryCardMeta({ className, ...props }: PatternElementAllowedProps) {
  return <Span className={cn('text-xs text-muted-foreground', className)} {...props} />;
}

export const SummaryCard = Object.assign(SummaryCardRoot, {
  Header: SummaryCardHeader,
  Title: SummaryCardTitle,
  Description: SummaryCardDescription,
  Section: SummaryCardSection,
  Actions: SummaryCardActions,
  Tags: SummaryCardTags,
  Tag: SummaryCardTag,
  Meta: SummaryCardMeta,
});
