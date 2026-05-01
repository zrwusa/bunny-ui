import { TouchableOpacity, type ViewProps } from 'react-native';
import { cn } from '../internal/cn';
import { View } from '../primitives';
import { Text } from './text';

export interface StepperProps extends Omit<ViewProps, 'style'> {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  decrementLabel?: string;
  incrementLabel?: string;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function Stepper({
  value,
  onChange,
  min = 0,
  max = 10,
  step = 1,
  className,
  decrementLabel = '−',
  incrementLabel = '+',
  ...props
}: StepperProps) {
  const canDecrement = value - step >= min;
  const canIncrement = value + step <= max;

  return (
    <View className={cn('flex-row items-center gap-2', className)} {...props}>
      <TouchableOpacity
        onPress={() => canDecrement && onChange(clamp(value - step, min, max))}
        activeOpacity={canDecrement ? 0.7 : 1}
        disabled={!canDecrement}
        className={cn(
          'size-9 items-center justify-center rounded-full border',
          canDecrement ? 'border-primary bg-primary' : 'border-border bg-background'
        )}
      >
        <Text size="lg" weight="bold" tone={canDecrement ? 'inverse' : 'muted'}>
          {decrementLabel}
        </Text>
      </TouchableOpacity>

      <Text className="min-w-7 text-center" size="lg" weight="semibold">
        {value}
      </Text>

      <TouchableOpacity
        onPress={() => canIncrement && onChange(clamp(value + step, min, max))}
        activeOpacity={canIncrement ? 0.7 : 1}
        disabled={!canIncrement}
        className={cn(
          'size-9 items-center justify-center rounded-full border',
          canIncrement ? 'border-primary bg-primary' : 'border-border bg-background'
        )}
      >
        <Text size="lg" weight="bold" tone={canIncrement ? 'inverse' : 'muted'}>
          {incrementLabel}
        </Text>
      </TouchableOpacity>
    </View>
  );
}
