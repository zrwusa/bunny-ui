import { Text, TouchableOpacity, View, cn } from '@bunny-ui/ui-native';
import type { PatternViewAllowedProps } from '../internal/props';

export interface SectionTitleProps extends PatternViewAllowedProps {
  title: string;
  actionLabel?: string;
  onActionPress?: () => void;
}

export function SectionTitle({
  title,
  actionLabel,
  onActionPress,
  className,
  ...props
}: SectionTitleProps) {
  return (
    <View className={cn('mb-md flex-row items-center justify-between', className)} {...props}>
      <Text weight="semibold" tone="secondary">
        {title}
      </Text>
      {actionLabel ? (
        <TouchableOpacity onPress={onActionPress}>
          <Text size="sm" weight="medium" tone="primary">
            {actionLabel}
          </Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
}
