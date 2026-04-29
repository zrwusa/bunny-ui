import { View, cn } from '@bunny-ui/ui-native';
import type { PropsWithChildren } from 'react';
import type { ViewProps } from 'react-native';

export interface SectionSurfaceProps extends PropsWithChildren<ViewProps> {}
export interface SectionSurfaceHeaderProps extends PropsWithChildren<ViewProps> {}
export interface SectionSurfaceContentProps extends PropsWithChildren<ViewProps> {}

function SectionSurfaceRoot({ children, className, ...props }: SectionSurfaceProps) {
  return (
    <View
      className={cn('rounded-xl border border-border bg-secondary-disabled p-3', className)}
      {...props}
    >
      {children}
    </View>
  );
}

function SectionSurfaceHeader({ children, className, ...props }: SectionSurfaceHeaderProps) {
  return (
    <View className={cn('mb-3', className)} {...props}>
      {children}
    </View>
  );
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
  Content: SectionSurfaceContent,
});
