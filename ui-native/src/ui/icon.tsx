/**
 * Icon Component - Centralized icon management
 */

import {
  Feather,
  FontAwesome5,
  Ionicons,
  MaterialCommunityIcons,
  MaterialIcons,
} from '@expo/vector-icons';
import type * as React from 'react';
import type { StyleProp, TextStyle } from 'react-native';
import { useTheme } from '../theme';

type IconSet = 'MaterialIcons' | 'MaterialCommunityIcons' | 'Ionicons' | 'FontAwesome5' | 'Feather';
export const ICONS: Record<string, { set: IconSet; name: string }> = {
  home: { set: 'MaterialIcons', name: 'home' },
  metawheel: { set: 'MaterialCommunityIcons', name: 'circle-outline' },
  profile: { set: 'MaterialIcons', name: 'person' },
  calendar: { set: 'MaterialIcons', name: 'calendar-today' },
  menu: { set: 'MaterialIcons', name: 'menu' },
  cart: { set: 'MaterialIcons', name: 'shopping-cart' },
  back: { set: 'MaterialIcons', name: 'arrow-back' },
  close: { set: 'MaterialIcons', name: 'close' },
  edit: { set: 'MaterialIcons', name: 'edit' },
  plus: { set: 'MaterialIcons', name: 'add' },
  check: { set: 'MaterialIcons', name: 'check' },
  checkCircle: { set: 'MaterialIcons', name: 'check-circle' },
  search: { set: 'MaterialIcons', name: 'search' },
  filter: { set: 'MaterialIcons', name: 'filter-list' },
  share: { set: 'MaterialIcons', name: 'share' },
  download: { set: 'MaterialIcons', name: 'download' },
  settings: { set: 'MaterialIcons', name: 'settings' },
  help: { set: 'MaterialIcons', name: 'help-outline' },
  lock: { set: 'MaterialIcons', name: 'lock' },
  notification: { set: 'MaterialIcons', name: 'notifications' },
  eye: { set: 'MaterialIcons', name: 'visibility' },
  eyeOff: { set: 'MaterialIcons', name: 'visibility-off' },
  chevronRight: { set: 'MaterialIcons', name: 'chevron-right' },
  chevronDown: { set: 'MaterialIcons', name: 'expand-more' },
  chevronUp: { set: 'MaterialIcons', name: 'expand-less' },
  arrowUp: { set: 'MaterialIcons', name: 'arrow-upward' },
  arrowDown: { set: 'MaterialIcons', name: 'arrow-downward' },
  star: { set: 'MaterialIcons', name: 'star' },
  starOutline: { set: 'MaterialIcons', name: 'star-outline' },
  warning: { set: 'MaterialIcons', name: 'warning' },
  info: { set: 'MaterialIcons', name: 'info' },
  error: { set: 'MaterialIcons', name: 'error' },
  success: { set: 'MaterialIcons', name: 'check-circle' },
  food: { set: 'MaterialIcons', name: 'restaurant' },
  breakfast: { set: 'MaterialCommunityIcons', name: 'food-croissant' },
  lunch: { set: 'MaterialCommunityIcons', name: 'food' },
  dinner: { set: 'MaterialCommunityIcons', name: 'silverware-fork-knife' },
  snack: { set: 'MaterialCommunityIcons', name: 'food-apple' },
  mealPlan: { set: 'MaterialIcons', name: 'assignment' },
  leaf: { set: 'MaterialCommunityIcons', name: 'leaf' },
  organic: { set: 'MaterialCommunityIcons', name: 'sprout' },
  testing: { set: 'MaterialCommunityIcons', name: 'microscope' },
  dna: { set: 'MaterialCommunityIcons', name: 'dna' },
  results: { set: 'MaterialIcons', name: 'assessment' },
  chart: { set: 'MaterialIcons', name: 'show-chart' },
  doctor: { set: 'MaterialCommunityIcons', name: 'doctor' },
  pill: { set: 'MaterialCommunityIcons', name: 'pill' },
  heart: { set: 'MaterialIcons', name: 'favorite' },
  heartOutline: { set: 'MaterialIcons', name: 'favorite-outline' },
  shop: { set: 'MaterialIcons', name: 'store' },
  coaching: { set: 'MaterialIcons', name: 'mail' },
  exercise: { set: 'MaterialIcons', name: 'directions-run' },
  support: { set: 'MaterialIcons', name: 'chat' },
  store: { set: 'MaterialIcons', name: 'storefront' },
  hourglass: { set: 'MaterialIcons', name: 'hourglass-empty' },
  scale: { set: 'MaterialCommunityIcons', name: 'scale-bathroom' },
  protocols: { set: 'MaterialCommunityIcons', name: 'clipboard-list' },
  precision: { set: 'MaterialCommunityIcons', name: 'target' },
  eating: { set: 'MaterialCommunityIcons', name: 'silverware-variant' },
  environment: { set: 'MaterialIcons', name: 'home' },
  routine: { set: 'MaterialIcons', name: 'schedule' },
  fitness: { set: 'MaterialCommunityIcons', name: 'dumbbell' },
  healthStatus: { set: 'MaterialIcons', name: 'favorite' },
  outlook: { set: 'MaterialCommunityIcons', name: 'head-lightbulb' },
  approach: { set: 'MaterialIcons', name: 'gps-fixed' },
  measurements: { set: 'MaterialCommunityIcons', name: 'human-male-height' },
  nutrition: { set: 'MaterialCommunityIcons', name: 'food-apple' },
  sleep: { set: 'MaterialCommunityIcons', name: 'sleep' },
  stress: { set: 'MaterialCommunityIcons', name: 'meditation' },
  hydration: { set: 'MaterialCommunityIcons', name: 'water' },
  social: { set: 'MaterialIcons', name: 'people' },
  purpose: { set: 'MaterialIcons', name: 'flag' },
  premium: { set: 'MaterialIcons', name: 'star' },
  precisionBadge: { set: 'MaterialCommunityIcons', name: 'diamond-stone' },
} as const;

export type IconName = keyof typeof ICONS;

export interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
  style?: StyleProp<TextStyle>;
}

export function Icon({ name, size = 24, color, style }: IconProps) {
  const {
    theme: { colors },
  } = useTheme();
  const iconConfig = ICONS[name];

  if (!iconConfig) {
    console.warn(`Icon \"${name}\" not found`);
    return null;
  }

  const commonProps = { size, color: color ?? colors['muted-foreground'], style };

  switch (iconConfig.set) {
    case 'MaterialIcons':
      return (
        <MaterialIcons
          name={iconConfig.name as React.ComponentProps<typeof MaterialIcons>['name']}
          {...commonProps}
        />
      );
    case 'MaterialCommunityIcons':
      return (
        <MaterialCommunityIcons
          name={iconConfig.name as React.ComponentProps<typeof MaterialCommunityIcons>['name']}
          {...commonProps}
        />
      );
    case 'Ionicons':
      return (
        <Ionicons
          name={iconConfig.name as React.ComponentProps<typeof Ionicons>['name']}
          {...commonProps}
        />
      );
    case 'FontAwesome5':
      return (
        <FontAwesome5
          name={iconConfig.name as React.ComponentProps<typeof FontAwesome5>['name']}
          {...commonProps}
        />
      );
    case 'Feather':
      return (
        <Feather
          name={iconConfig.name as React.ComponentProps<typeof Feather>['name']}
          {...commonProps}
        />
      );
    default:
      return (
        <MaterialIcons
          name={iconConfig.name as React.ComponentProps<typeof MaterialIcons>['name']}
          {...commonProps}
        />
      );
  }
}

export { MaterialIcons, MaterialCommunityIcons, Ionicons, FontAwesome5, Feather };
