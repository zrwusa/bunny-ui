import { Text, View, cn } from '@bunny-ui/native';
import type React from 'react';
import type { PatternTextAllowedProps, PatternViewAllowedProps } from '../internal/props';

export interface SectionSurfaceProps extends PatternViewAllowedProps {
  title?: React.ReactNode;
  rightAction?: React.ReactNode;
}
export interface SectionSurfaceHeaderProps extends PatternViewAllowedProps {}
export interface SectionSurfaceTitleProps extends PatternTextAllowedProps {}
export interface SectionSurfaceContentProps extends PatternViewAllowedProps {}

function SectionSurfaceRoot({
  children,
  className,
  title,
  rightAction,
  ...props
}: SectionSurfaceProps) {
  const hasComposedHeader = title != null || rightAction != null;

  return (
    <View
      className={cn('rounded-xl border border-border bg-secondary-disabled p-3', className)}
      {...props}
    >
      {hasComposedHeader ? (
        <SectionSurfaceHeader>
          {title != null ? <SectionSurfaceTitle>{title}</SectionSurfaceTitle> : <View />}
          {rightAction}
        </SectionSurfaceHeader>
      ) : null}
      {hasComposedHeader ? <SectionSurfaceContent>{children}</SectionSurfaceContent> : children}
    </View>
  );
}

function SectionSurfaceHeader({ children, className, ...props }: SectionSurfaceHeaderProps) {
  return (
    <View className={cn('mb-3 flex-row items-center justify-between gap-3', className)} {...props}>
      {children}
    </View>
  );
}

function SectionSurfaceTitle({ className, ...props }: SectionSurfaceTitleProps) {
  return <Text className={cn('font-heading text-base font-semibold', className)} {...props} />;
}

function SectionSurfaceContent({ children, className, ...props }: SectionSurfaceContentProps) {
  return (
    <View className={className} {...props}>
      {children}
    </View>
  );
}

export const SectionSurface = Object.assign(SectionSurfaceRoot, {
  Header: SectionSurfaceHeader,
  Title: SectionSurfaceTitle,
  Content: SectionSurfaceContent,
});
