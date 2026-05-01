import { nativeThemes } from '@bunny-ui/design-tokens';
import {
  Feather,
  FontAwesome5,
  Ionicons,
  MaterialCommunityIcons,
  MaterialIcons,
} from '@expo/vector-icons';
import type * as React from 'react';
import type { StyleProp, TextStyle } from 'react-native';
import { Circle, Line, Path, Polygon, Polyline, Rect, Svg } from 'react-native-svg';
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

interface IconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
}

const healthIconDefaults = {
  size: 32,
  color: nativeThemes.default.light.colors['muted-foreground'],
  strokeWidth: 1.5,
};

// --- Explore ---

/** Food pyramid with glass */
export function FoodPyramidIcon({
  size = healthIconDefaults.size,
  color = healthIconDefaults.color,
  strokeWidth = healthIconDefaults.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Polygon
        points="12,2 3,20 21,20"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <Line x1="6" y1="13" x2="18" y2="13" stroke={color} strokeWidth={strokeWidth} />
      <Line x1="8" y1="17" x2="16" y2="17" stroke={color} strokeWidth={strokeWidth} />
      <Line x1="4.5" y1="20" x2="19.5" y2="20" stroke={color} strokeWidth={strokeWidth} />
    </Svg>
  );
}

/** Hand pouring / purity */
export function PurityIcon({
  size = healthIconDefaults.size,
  color = healthIconDefaults.color,
  strokeWidth = healthIconDefaults.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 2C8 2 5 5 5 9c0 3 2 5 4 6.5V18h6v-2.5c2-1.5 4-3.5 4-6.5 0-4-3-7-7-7z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <Circle cx="12" cy="9" r="2" stroke={color} strokeWidth={strokeWidth} />
      <Line
        x1="9"
        y1="21"
        x2="15"
        y2="21"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

/** Covered dish / cloche */
export function OrderBreakfastIcon({
  size = healthIconDefaults.size,
  color = healthIconDefaults.color,
  strokeWidth = healthIconDefaults.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M3 17h18" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <Path d="M4 17c0-5 3.5-9 8-9s8 4 8 9" stroke={color} strokeWidth={strokeWidth} />
      <Circle cx="12" cy="6" r="1" stroke={color} strokeWidth={strokeWidth} />
      <Path d="M2 19h20" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </Svg>
  );
}

/** Plate with utensils */
export function OrderLunchIcon({
  size = healthIconDefaults.size,
  color = healthIconDefaults.color,
  strokeWidth = healthIconDefaults.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="8" stroke={color} strokeWidth={strokeWidth} />
      <Circle cx="12" cy="12" r="5" stroke={color} strokeWidth={strokeWidth} />
      <Line
        x1="2"
        y1="19"
        x2="4"
        y2="5"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Path
        d="M20 5v6c0 1-1 2-2 2h0c-1 0-2-1-2-2V5"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Line
        x1="19"
        y1="13"
        x2="19"
        y2="19"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

/** Fork and knife dinner plate */
export function OrderDinnerIcon({
  size = healthIconDefaults.size,
  color = healthIconDefaults.color,
  strokeWidth = healthIconDefaults.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="8" stroke={color} strokeWidth={strokeWidth} />
      <Path
        d="M9 8l-1 4 2 1-1 5"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M15 8v3l-1.5 1 1.5 1v4"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/** Cupcake */
export function OrderSnackIcon({
  size = healthIconDefaults.size,
  color = healthIconDefaults.color,
  strokeWidth = healthIconDefaults.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M8 11h8l-1 9H9l-1-9z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <Path d="M7 11c0-3 2-5 5-5s5 2 5 5" stroke={color} strokeWidth={strokeWidth} />
      <Path d="M10 6c-1-2 0-4 2-4s3 2 2 4" stroke={color} strokeWidth={strokeWidth} />
    </Svg>
  );
}

/** Clipboard checklist */
export function MealPlansIcon({
  size = healthIconDefaults.size,
  color = healthIconDefaults.color,
  strokeWidth = healthIconDefaults.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect x="5" y="3" width="14" height="18" rx="2" stroke={color} strokeWidth={strokeWidth} />
      <Rect x="9" y="1" width="6" height="4" rx="1" stroke={color} strokeWidth={strokeWidth} />
      <Line
        x1="9"
        y1="10"
        x2="15"
        y2="10"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Line
        x1="9"
        y1="14"
        x2="15"
        y2="14"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Line
        x1="9"
        y1="18"
        x2="13"
        y2="18"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

/** Calendar with check */
export function BookInstoreIcon({
  size = healthIconDefaults.size,
  color = healthIconDefaults.color,
  strokeWidth = healthIconDefaults.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect x="3" y="4" width="18" height="17" rx="2" stroke={color} strokeWidth={strokeWidth} />
      <Line x1="3" y1="9" x2="21" y2="9" stroke={color} strokeWidth={strokeWidth} />
      <Line
        x1="8"
        y1="2"
        x2="8"
        y2="6"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Line
        x1="16"
        y1="2"
        x2="16"
        y2="6"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Polyline
        points="9,14 11,16 15,12"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

// --- General ---

/** Shopping cart */
export function ShopIcon({
  size = healthIconDefaults.size,
  color = healthIconDefaults.color,
  strokeWidth = healthIconDefaults.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Circle cx="9" cy="21" r="1" stroke={color} strokeWidth={strokeWidth} />
      <Circle cx="20" cy="21" r="1" stroke={color} strokeWidth={strokeWidth} />
    </Svg>
  );
}

/** Clipboard with medical cross */
export function HealthCoachingIcon({
  size = healthIconDefaults.size,
  color = healthIconDefaults.color,
  strokeWidth = healthIconDefaults.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect x="5" y="3" width="14" height="18" rx="2" stroke={color} strokeWidth={strokeWidth} />
      <Rect x="9" y="1" width="6" height="4" rx="1" stroke={color} strokeWidth={strokeWidth} />
      <Line
        x1="12"
        y1="10"
        x2="12"
        y2="16"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Line
        x1="9"
        y1="13"
        x2="15"
        y2="13"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

/** Person in yoga pose */
export function ExercisesIcon({
  size = healthIconDefaults.size,
  color = healthIconDefaults.color,
  strokeWidth = healthIconDefaults.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="4" r="2" stroke={color} strokeWidth={strokeWidth} />
      <Path
        d="M4 17l4-5 4 3 4-3 4 5"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Line
        x1="12"
        y1="6"
        x2="12"
        y2="14"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Line
        x1="8"
        y1="10"
        x2="16"
        y2="10"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

/** Person with heart */
export function PersonalCoachIcon({
  size = healthIconDefaults.size,
  color = healthIconDefaults.color,
  strokeWidth = healthIconDefaults.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="10" cy="6" r="3" stroke={color} strokeWidth={strokeWidth} />
      <Path
        d="M3 20c0-4 3-7 7-7s7 3 7 7"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Path
        d="M19 8c1-1 3-1 3.5.5s-.5 3-2.5 4.5c-2-1.5-3-3-2.5-4.5S18 7 19 8z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

// --- Premium ---

/** Monitor with checklist */
export function TestsIcon({
  size = healthIconDefaults.size,
  color = healthIconDefaults.color,
  strokeWidth = healthIconDefaults.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect x="2" y="3" width="20" height="14" rx="2" stroke={color} strokeWidth={strokeWidth} />
      <Line
        x1="8"
        y1="21"
        x2="16"
        y2="21"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Line x1="12" y1="17" x2="12" y2="21" stroke={color} strokeWidth={strokeWidth} />
      <Polyline
        points="7,9 9,11 12,8"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Line
        x1="14"
        y1="9"
        x2="17"
        y2="9"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Line
        x1="14"
        y1="12"
        x2="17"
        y2="12"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

/** Stacked documents */
export function ReportsIcon({
  size = healthIconDefaults.size,
  color = healthIconDefaults.color,
  strokeWidth = healthIconDefaults.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <Polyline
        points="14,2 14,8 20,8"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <Line
        x1="8"
        y1="13"
        x2="16"
        y2="13"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Line
        x1="8"
        y1="17"
        x2="12"
        y2="17"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

/** Clipboard with text */
export function HealthPlanIcon({
  size = healthIconDefaults.size,
  color = healthIconDefaults.color,
  strokeWidth = healthIconDefaults.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect x="5" y="3" width="14" height="18" rx="2" stroke={color} strokeWidth={strokeWidth} />
      <Line
        x1="9"
        y1="8"
        x2="15"
        y2="8"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Line
        x1="9"
        y1="12"
        x2="15"
        y2="12"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Line
        x1="9"
        y1="16"
        x2="13"
        y2="16"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

/** Person with headset */
export function CustomerCareIcon({
  size = healthIconDefaults.size,
  color = healthIconDefaults.color,
  strokeWidth = healthIconDefaults.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="8" r="4" stroke={color} strokeWidth={strokeWidth} />
      <Path
        d="M4 21c0-4 3.5-7 8-7s8 3 8 7"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Path
        d="M5 10V9a7 7 0 0 1 14 0v1"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Path
        d="M5 10v2a2 2 0 0 1-2 2h0a2 2 0 0 1-2-2v-1a2 2 0 0 1 2-2h2z"
        stroke={color}
        strokeWidth={strokeWidth}
      />
      <Path
        d="M19 10v2a2 2 0 0 0 2 2h0a2 2 0 0 0 2-2v-1a2 2 0 0 0-2-2h-2z"
        stroke={color}
        strokeWidth={strokeWidth}
      />
    </Svg>
  );
}

// --- Precision ---

/** Flask */
export function PrecisionTestingIcon({
  size = healthIconDefaults.size,
  color = healthIconDefaults.color,
  strokeWidth = healthIconDefaults.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M9 3h6v5l4 8a2 2 0 0 1-1.8 3H6.8a2 2 0 0 1-1.8-3l4-8V3z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <Line
        x1="9"
        y1="3"
        x2="15"
        y2="3"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Line x1="7" y1="15" x2="17" y2="15" stroke={color} strokeWidth={strokeWidth} />
    </Svg>
  );
}

/** Document with fork */
export function PersonalisedDietIcon({
  size = healthIconDefaults.size,
  color = healthIconDefaults.color,
  strokeWidth = healthIconDefaults.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect x="4" y="2" width="16" height="20" rx="2" stroke={color} strokeWidth={strokeWidth} />
      <Line
        x1="12"
        y1="7"
        x2="12"
        y2="17"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Line
        x1="9"
        y1="7"
        x2="9"
        y2="11"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Line
        x1="15"
        y1="7"
        x2="15"
        y2="11"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

/** Atom / molecular */
export function BiologicalAgeIcon({
  size = healthIconDefaults.size,
  color = healthIconDefaults.color,
  strokeWidth = healthIconDefaults.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="2" stroke={color} strokeWidth={strokeWidth} />
      <Path d="M12 2c3 3 3 7 0 10s-3 7 0 10" stroke={color} strokeWidth={strokeWidth} />
      <Path d="M2 12c3-3 7-3 10 0s7 3 10 0" stroke={color} strokeWidth={strokeWidth} />
    </Svg>
  );
}

/** Bathroom scale */
export function WeightShifterIcon({
  size = healthIconDefaults.size,
  color = healthIconDefaults.color,
  strokeWidth = healthIconDefaults.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect x="4" y="4" width="16" height="16" rx="3" stroke={color} strokeWidth={strokeWidth} />
      <Circle cx="12" cy="12" r="4" stroke={color} strokeWidth={strokeWidth} />
      <Line
        x1="12"
        y1="12"
        x2="14"
        y2="10"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Path d="M8 20h8" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </Svg>
  );
}

/** Multiple documents */
export function CompiledResultsIcon({
  size = healthIconDefaults.size,
  color = healthIconDefaults.color,
  strokeWidth = healthIconDefaults.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect x="6" y="4" width="14" height="18" rx="2" stroke={color} strokeWidth={strokeWidth} />
      <Path
        d="M4 6v14a2 2 0 0 0 2 2"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Line
        x1="10"
        y1="10"
        x2="16"
        y2="10"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Line
        x1="10"
        y1="14"
        x2="16"
        y2="14"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

/** Person with apple */
export function HealthProtocolsIcon({
  size = healthIconDefaults.size,
  color = healthIconDefaults.color,
  strokeWidth = healthIconDefaults.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="6" r="3" stroke={color} strokeWidth={strokeWidth} />
      <Path
        d="M6 21c0-4 2.5-7 6-7s6 3 6 7"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Circle cx="18" cy="6" r="2.5" stroke={color} strokeWidth={strokeWidth} />
      <Path
        d="M18 3.5c0-1 .5-1.5 1-1.5"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}
