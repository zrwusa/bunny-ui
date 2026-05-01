import { Text, TouchableOpacity, View, cn } from '@bunny-ui/native';
import type React from 'react';
import type { PatternTextAllowedProps, PatternViewAllowedProps } from '../internal/props';

export interface SectionTitleProps extends PatternViewAllowedProps {
  title?: React.ReactNode;
  actionLabel?: React.ReactNode;
  onActionPress?: () => void;
}

export interface SectionTitleTextProps extends PatternTextAllowedProps {}
export interface SectionTitleActionProps extends PatternTextAllowedProps {
  onPress?: () => void;
}

function SectionTitleRoot({
  title,
  actionLabel,
  onActionPress,
  children,
  className,
  ...props
}: SectionTitleProps) {
  return (
    <View className={cn('mb-md flex-row items-center justify-between', className)} {...props}>
      {children ?? (
        <>
          {title != null ? <SectionTitleText>{title}</SectionTitleText> : <View />}
          {actionLabel != null ? (
            <SectionTitleAction onPress={onActionPress}>{actionLabel}</SectionTitleAction>
          ) : null}
        </>
      )}
    </View>
  );
}

function SectionTitleText({ className, ...props }: SectionTitleTextProps) {
  return <Text className={className} weight="semibold" tone="secondary" {...props} />;
}

function SectionTitleAction({ onPress, className, ...props }: SectionTitleActionProps) {
  return (
    <TouchableOpacity onPress={onPress}>
      <Text className={className} size="sm" weight="medium" tone="primary" {...props} />
    </TouchableOpacity>
  );
}

export const SectionTitle = Object.assign(SectionTitleRoot, {
  Text: SectionTitleText,
  Action: SectionTitleAction,
});
