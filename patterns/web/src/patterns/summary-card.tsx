import { Badge, type BadgeProps, Card, Div, P, Span } from '@bunny-ui/ui-web';
import { cn } from '@bunny-ui/ui-web';
import type { ComponentProps, ReactNode } from 'react';

export interface SummaryCardProps extends ComponentProps<typeof Card> {}
export interface SummaryCardHeaderProps extends ComponentProps<typeof Div> {}
export interface SummaryCardTitleProps extends ComponentProps<typeof Span> {}
export interface SummaryCardDescriptionProps extends ComponentProps<typeof P> {}
export interface SummaryCardSectionProps extends ComponentProps<typeof Div> {}
export interface SummaryCardTagProps extends BadgeProps {}

function Root({ className, ...props }: SummaryCardProps) {
  return <Card className={cn('gap-4', className)} {...props} />;
}
function Header({ className, ...props }: SummaryCardHeaderProps) {
  return <Div className={cn('flex flex-col gap-2', className)} {...props} />;
}
function Title({ className, ...props }: SummaryCardTitleProps) {
  return (
    <Span
      className={cn('font-heading text-base font-semibold text-card-foreground', className)}
      {...props}
    />
  );
}
function Description({ className, ...props }: SummaryCardDescriptionProps) {
  return <P className={cn('text-sm text-muted-foreground', className)} {...props} />;
}
function Section({ className, ...props }: SummaryCardSectionProps) {
  return <Div className={cn('flex flex-col gap-2', className)} {...props} />;
}
function Tags({ className, ...props }: ComponentProps<typeof Div>) {
  return <Div className={cn('flex flex-wrap gap-2', className)} {...props} />;
}
function Tag({ variant = 'secondary', ...props }: SummaryCardTagProps) {
  return <Badge variant={variant} {...props} />;
}
function Meta({
  className,
  children,
  ...props
}: ComponentProps<typeof Span> & { children?: ReactNode }) {
  return (
    <Span className={cn('text-xs text-muted-foreground', className)} {...props}>
      {children}
    </Span>
  );
}

export const SummaryCard = Object.assign(Root, {
  Header,
  Title,
  Description,
  Section,
  Tags,
  Tag,
  Meta,
});
