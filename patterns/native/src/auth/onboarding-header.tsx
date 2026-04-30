import { Text, View, cn } from '@bunny-ui/ui-native';
import type { PatternViewAllowedProps } from '../internal/props';

export interface OnboardingHeaderProps extends PatternViewAllowedProps {
  title: string;
  tone?: 'primary' | 'surface';
}

export function OnboardingHeader({
  title,
  tone = 'primary',
  className,
  style,
  ...props
}: OnboardingHeaderProps) {
  const inverse = tone === 'primary';

  return (
    <View
      className={cn(
        'items-center rounded-b-3xl px-6 pb-7',
        inverse ? 'bg-primary' : 'bg-background',
        className
      )}
      style={style}
      {...props}
    >
      <Text
        className="text-center"
        size="xl"
        weight="semibold"
        tone={inverse ? 'inverse' : 'default'}
      >
        {title}
      </Text>
    </View>
  );
}
