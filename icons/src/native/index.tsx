import {
  Feather,
  FontAwesome5,
  Ionicons,
  MaterialCommunityIcons,
  MaterialIcons,
} from '@expo/vector-icons';
import type * as React from 'react';
import type { StyleProp, TextStyle } from 'react-native';
import { type IconName, iconRegistry } from '../registry';

export { iconRegistry, type IconName } from '../registry';

export interface NativeIconProps {
  name: IconName;
  size?: number;
  color?: string;
  style?: StyleProp<TextStyle>;
}

export function NativeIcon({ name, size = 24, color, style }: NativeIconProps) {
  const iconConfig = iconRegistry[name];

  if (!iconConfig) {
    console.warn(`Icon "${name}" not found`);
    return null;
  }

  const commonProps = { size, color, style };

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

export { Feather, FontAwesome5, Ionicons, MaterialCommunityIcons, MaterialIcons };
