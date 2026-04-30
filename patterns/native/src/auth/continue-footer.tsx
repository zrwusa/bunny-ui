import { Button, View, cn } from '@bunny-ui/ui-native';
import type { PatternViewAllowedProps } from '../internal/props';

export interface ContinueFooterProps extends PatternViewAllowedProps {
  disabled?: boolean;
  onPress: () => void;
  label: string;
}

export function ContinueFooter({
  disabled,
  onPress,
  label,
  className,
  style,
  ...props
}: ContinueFooterProps) {
  return (
    <View
      className={cn('absolute bottom-0 left-0 right-0 items-center pb-8 pt-4', className)}
      style={style}
      {...props}
    >
      <Button
        fullWidth={false}
        className="min-h-12 w-64 rounded-full"
        disabled={disabled}
        onPress={onPress}
      >
        {label}
      </Button>
    </View>
  );
}
