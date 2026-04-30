import type { ColorRole } from '@bunny-ui/design-tokens';
import { NativeIcon, type NativeIconProps } from '@bunny-ui/icons/native';
import { useTheme } from '../theme';

export { iconRegistry as ICONS, type IconName } from '@bunny-ui/icons/native';

export const iconSizes = {
  xs: 12,
  sm: 16,
  md: 20,
  lg: 24,
  xl: 32,
  '2xl': 36,
  '3xl': 48,
} as const;

export type IconSize = keyof typeof iconSizes;
export type IconTone = ColorRole | 'inherit';

export interface IconProps extends Omit<NativeIconProps, 'color' | 'size'> {
  /** Governed icon size. Numeric sizes are temporarily supported for migration only. */
  size?: IconSize | number;
  /** Semantic icon color role. Use `inherit` when the surrounding text/icon context owns color. */
  tone?: IconTone;
  /** @deprecated Temporary escape hatch while app icons migrate to semantic tones. */
  color?: string;
}

function resolveIconSize(size: IconProps['size']) {
  if (size == null) {
    return iconSizes.lg;
  }

  return typeof size === 'number' ? size : iconSizes[size];
}

export function Icon({ color, size, tone = 'muted-foreground', ...props }: IconProps) {
  const {
    theme: { colors },
  } = useTheme();

  const resolvedColor = color ?? (tone === 'inherit' ? undefined : colors[tone]);

  return <NativeIcon color={resolvedColor} size={resolveIconSize(size)} {...props} />;
}
