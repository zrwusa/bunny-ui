import { NativeIcon, type NativeIconProps } from '@bunny-ui/icons/native';
import { useTheme } from '../theme';

export { iconRegistry as ICONS, type IconName } from '@bunny-ui/icons/native';

export interface IconProps extends Omit<NativeIconProps, 'color'> {
  /**
   * Transitional escape hatch while apps migrate to semantic icon tones.
   * New icon work should prefer governed tone APIs once introduced.
   */
  color?: string;
}

export function Icon({ color, ...props }: IconProps) {
  const {
    theme: { colors },
  } = useTheme();

  return <NativeIcon color={color ?? colors['muted-foreground']} {...props} />;
}
