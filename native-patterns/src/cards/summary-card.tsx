import { Badge, type BadgeProps, Card, Text, View } from '@bunny-ui/native';
import { cn } from '@bunny-ui/native';
import type React from 'react';
import type { PatternTextAllowedProps, PatternViewAllowedProps } from '../internal/props';

export interface SummaryCardProps extends PatternViewAllowedProps {
  title?: React.ReactNode;
  description?: React.ReactNode;
  meta?: React.ReactNode;
  action?: React.ReactNode;
}
export interface SummaryCardHeaderProps extends PatternViewAllowedProps {}
export interface SummaryCardTextProps extends PatternTextAllowedProps {}
export interface SummaryCardSectionProps extends PatternViewAllowedProps {}
export interface SummaryCardActionsProps extends PatternViewAllowedProps {}
export interface SummaryCardTagProps extends Omit<BadgeProps, 'style' | 'textProps'> {}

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
          <View className="flex-1 gap-2">
            {title != null ? <SummaryCardTitle>{title}</SummaryCardTitle> : null}
            {description != null ? (
              <SummaryCardDescription>{description}</SummaryCardDescription>
            ) : null}
            {meta != null ? <SummaryCardMeta>{meta}</SummaryCardMeta> : null}
          </View>
          {action != null ? <SummaryCardActions>{action}</SummaryCardActions> : null}
        </SummaryCardHeader>
      ) : null}
      {children}
    </Card>
  );
}
function SummaryCardHeader({ className, ...props }: SummaryCardHeaderProps) {
  return (
    <View className={cn('flex-row items-start justify-between gap-3', className)} {...props} />
  );
}
function SummaryCardTitle({ className, ...props }: SummaryCardTextProps) {
  return (
    <Text
      className={cn('font-heading text-base font-semibold text-card-foreground', className)}
      {...props}
    />
  );
}
function SummaryCardDescription({ className, ...props }: SummaryCardTextProps) {
  return <Text className={cn('font-body text-sm text-muted-foreground', className)} {...props} />;
}
function SummaryCardSection({ className, ...props }: SummaryCardSectionProps) {
  return <View className={cn('gap-2', className)} {...props} />;
}
function SummaryCardActions({ className, ...props }: SummaryCardActionsProps) {
  return <View className={cn('flex-row flex-wrap items-center gap-2', className)} {...props} />;
}
function SummaryCardTags({ className, ...props }: PatternViewAllowedProps) {
  return <View className={cn('flex-row flex-wrap gap-2', className)} {...props} />;
}
function SummaryCardTag({ variant = 'secondary', ...props }: SummaryCardTagProps) {
  return <Badge variant={variant} {...props} />;
}
function SummaryCardMeta({ className, ...props }: SummaryCardTextProps) {
  return <Text className={cn('font-body text-xs text-muted-foreground', className)} {...props} />;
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
