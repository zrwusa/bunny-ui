import { nativeThemes } from '@bunny-ui/design-tokens';
import { Circle, Line, Path, Polyline, Rect, Svg } from 'react-native-svg';

interface IconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
}

const d = {
  size: 24,
  color: nativeThemes.default.light.colors['muted-foreground'],
  strokeWidth: 1.5,
};

// --- Schedule / Health Plan ---

/** Sunrise */
export function SunriseIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M4 18h16" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <Path d="M6 14c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke={color} strokeWidth={strokeWidth} />
      <Line
        x1="12"
        y1="2"
        x2="12"
        y2="5"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Line
        x1="4.2"
        y1="6.2"
        x2="6.3"
        y2="8.3"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Line
        x1="19.8"
        y1="6.2"
        x2="17.7"
        y2="8.3"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

/** Pill capsule */
export function PillIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M10.5 2.5l11 11a4.24 4.24 0 0 1-6 6l-11-11a4.24 4.24 0 0 1 6-6z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <Line x1="8" y1="16" x2="16" y2="8" stroke={color} strokeWidth={strokeWidth} />
    </Svg>
  );
}

/** Bowl with steam */
export function BowlIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M3 12h18c0 4.4-3.6 8-8 8H11c-4.4 0-8-3.6-8-8z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <Path d="M9 5c0-1 1-2 1-3" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <Path d="M12 5c0-1 1-2 1-3" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <Path d="M15 5c0-1 1-2 1-3" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </Svg>
  );
}

/** Walking person */
export function WalkingIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="13" cy="4" r="2" stroke={color} strokeWidth={strokeWidth} />
      <Path
        d="M10 10l-2 8h2l2-4 2 4h2l-2-8"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path d="M10 10l-3-2" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <Path d="M14 10l3-2" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </Svg>
  );
}

/** Meditation / yoga pose */
export function MeditationIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="5" r="2.5" stroke={color} strokeWidth={strokeWidth} />
      <Path
        d="M8 20c0-2 1.5-4 4-4s4 2 4 4"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Path
        d="M6 14l3-3 3 1 3-1 3 3"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/** Fish */
export function FishIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M18 12c-3 4-9 4-12 0 3-4 9-4 12 0z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <Circle cx="15" cy="12" r="1" fill={color} />
      <Path
        d="M3 9l3 3-3 3"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/** Flexed bicep */
export function MuscleIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M7 18c-1-1-2-3-2-5 0-3 2-5 3-6l2 3c1-2 3-3 4-3 2 0 3 2 3 4 0 3-2 5-4 7H7z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/** Smoothie cup */
export function SmoothieIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M8 4h8l-1.5 16h-5L8 4z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <Line
        x1="7"
        y1="4"
        x2="17"
        y2="4"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Path d="M12 4V1" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <Line x1="9" y1="10" x2="15" y2="10" stroke={color} strokeWidth={strokeWidth} />
    </Svg>
  );
}

/** Pita / wrap */
export function WrapIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M5 18c0-7 3-14 7-14s7 7 7 14H5z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <Path d="M9 14c1-1 3-1 4 0" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </Svg>
  );
}

/** Drumstick */
export function DrumstickIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M15 3c3 0 6 2 6 5s-2 5-5 5l-3-1-4 8h-3l3-9c-2-1-3-3-3-5 0-2 2-3 4-3h5z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

// --- Exercises ---

/** Running person */
export function RunningIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="14" cy="4" r="2" stroke={color} strokeWidth={strokeWidth} />
      <Path
        d="M7 22l3-7 3 2 4-8"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path d="M17 11l2-3" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <Path d="M10 15l-3 0" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </Svg>
  );
}

/** Lightning bolt / explosion */
export function ExplosionIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/** Bicycle */
export function CyclingIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="6" cy="16" r="4" stroke={color} strokeWidth={strokeWidth} />
      <Circle cx="18" cy="16" r="4" stroke={color} strokeWidth={strokeWidth} />
      <Path
        d="M6 16l4-6h4l4 6"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path d="M14 10l-2-4" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </Svg>
  );
}

/** Dumbbell */
export function DumbbellIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M6 7v10M18 7v10M6 12h12"
        stroke={color}
        strokeWidth={strokeWidth + 0.5}
        strokeLinecap="round"
      />
      <Rect x="3" y="8" width="3" height="8" rx="1" stroke={color} strokeWidth={strokeWidth} />
      <Rect x="18" y="8" width="3" height="8" rx="1" stroke={color} strokeWidth={strokeWidth} />
    </Svg>
  );
}

/** Leg */
export function LegIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M10 3c0 4 2 7 2 11 0 3-1 5-1 7h4c0-2 1-4 1-7 0-4-2-7-2-11h-4z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <Path d="M9 21h6" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </Svg>
  );
}

/** Flame */
export function FlameIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 2c-2 4-6 6-6 11a6 6 0 0 0 12 0c0-5-4-7-6-11z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <Path
        d="M12 22c-1.5 0-3-1.3-3-3 0-2 2-3 3-5 1 2 3 3 3 5 0 1.7-1.5 3-3 3z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/** Cartwheel / acrobat */
export function AcrobatIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="16" cy="4" r="2" stroke={color} strokeWidth={strokeWidth} />
      <Path
        d="M4 20l4-8 4 2 4-6"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path d="M16 8l4-2" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <Path d="M12 14l-4 6" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </Svg>
  );
}

// --- Profile / Settings ---

/** Notification bell */
export function BellIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <Path
        d="M13.7 21a2 2 0 0 1-3.4 0"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

/** Lock / security */
export function LockIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect x="5" y="11" width="14" height="10" rx="2" stroke={color} strokeWidth={strokeWidth} />
      <Path
        d="M8 11V7a4 4 0 0 1 8 0v4"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Circle cx="12" cy="16" r="1.5" fill={color} />
    </Svg>
  );
}

/** Shield */
export function ShieldIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-4z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <Polyline
        points="9,12 11,14 15,10"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/** Gear / settings */
export function GearIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" stroke={color} strokeWidth={strokeWidth} />
      <Path
        d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/** Person silhouette */
export function PersonIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="7" r="4" stroke={color} strokeWidth={strokeWidth} />
      <Path
        d="M4 21c0-4 3.5-7 8-7s8 3 8 7"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

/** Credit card */
export function CreditCardIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect x="2" y="5" width="20" height="14" rx="2" stroke={color} strokeWidth={strokeWidth} />
      <Line x1="2" y1="10" x2="22" y2="10" stroke={color} strokeWidth={strokeWidth} />
      <Line
        x1="6"
        y1="15"
        x2="10"
        y2="15"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

/** Phone / mobile */
export function PhoneIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect x="6" y="2" width="12" height="20" rx="2" stroke={color} strokeWidth={strokeWidth} />
      <Line
        x1="10"
        y1="18"
        x2="14"
        y2="18"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

/** Sync arrows */
export function SyncIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M4 12a8 8 0 0 1 14-5"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Path
        d="M20 12a8 8 0 0 1-14 5"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Polyline
        points="18,3 18,7 14,7"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Polyline
        points="6,21 6,17 10,17"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/** Envelope / email */
export function EnvelopeIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect x="3" y="5" width="18" height="14" rx="2" stroke={color} strokeWidth={strokeWidth} />
      <Polyline
        points="3,5 12,13 21,5"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/** Mailbox */
export function MailboxIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M4 10v9a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-9"
        stroke={color}
        strokeWidth={strokeWidth}
      />
      <Path d="M4 10c0-3 2-5 5-5h6c3 0 5 2 5 5" stroke={color} strokeWidth={strokeWidth} />
      <Line x1="4" y1="10" x2="20" y2="10" stroke={color} strokeWidth={strokeWidth} />
      <Path d="M16 5V3" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </Svg>
  );
}

/** Document / paper */
export function DocumentIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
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
    </Svg>
  );
}

/** Pencil / edit */
export function PencilIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/** Target / bullseye */
export function TargetIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="10" stroke={color} strokeWidth={strokeWidth} />
      <Circle cx="12" cy="12" r="6" stroke={color} strokeWidth={strokeWidth} />
      <Circle cx="12" cy="12" r="2" stroke={color} strokeWidth={strokeWidth} />
    </Svg>
  );
}

/** Chat bubble */
export function ChatIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.2a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5A8.5 8.5 0 0 1 21 11.5z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/** Star */
export function StarIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1L12 2z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/** Question mark */
export function QuestionIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="10" stroke={color} strokeWidth={strokeWidth} />
      <Path
        d="M9 9a3 3 0 0 1 6 0c0 2-3 2.5-3 5"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Circle cx="12" cy="18" r="0.5" fill={color} />
    </Svg>
  );
}

/** Heart */
export function HeartIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.3l7.8-7.8 1-1.1a5.5 5.5 0 0 0 0-7.8z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/** Hourglass */
export function HourglassIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M6 2h12v6l-4 4 4 4v6H6v-6l4-4-4-4V2z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <Line
        x1="6"
        y1="2"
        x2="18"
        y2="2"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Line
        x1="6"
        y1="22"
        x2="18"
        y2="22"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

/** Clock */
export function ClockIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="10" stroke={color} strokeWidth={strokeWidth} />
      <Polyline
        points="12,6 12,12 16,14"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

// --- Nature / Metawheel ---

/** Water drop */
export function WaterDropIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 2C8 8 5 12 5 15a7 7 0 0 0 14 0c0-3-3-7-7-13z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/** Leaf */
export function LeafIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M17 3c-3 0-7 2-9 6-2 4-2 9 1 12"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Path
        d="M7 21c3 0 7-2 9-6 2-4 2-9-1-12"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Path d="M12 12L7 21" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </Svg>
  );
}

/** Brain */
export function BrainIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 4c-2 0-3 1-3 3 0-2-2-3-3.5-2S3 7 3 9c0 2 1 3 2 4-1 1-2 3-1 5s2 3 4 3h4"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M12 4c2 0 3 1 3 3 0-2 2-3 3.5-2S21 7 21 9c0 2-1 3-2 4 1 1 2 3 1 5s-2 3-4 3h-4"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Line x1="12" y1="4" x2="12" y2="21" stroke={color} strokeWidth={strokeWidth} />
    </Svg>
  );
}

/** Globe */
export function GlobeIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="10" stroke={color} strokeWidth={strokeWidth} />
      <Path
        d="M2 12h20M12 2c3 3 4.7 6.4 5 10s-2 7-5 10c-3-3-4.7-6.4-5-10s2-7 5-10z"
        stroke={color}
        strokeWidth={strokeWidth}
      />
    </Svg>
  );
}

/** Moon / crescent */
export function MoonIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M21 12.8A9 9 0 0 1 11.2 3 9 9 0 1 0 21 12.8z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/** Cloud */
export function CloudIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M6 19a4 4 0 0 1-.8-7.9A5 5 0 0 1 10 7a5 5 0 0 1 9.2 2.8A3 3 0 0 1 20 16H6z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/** Wind / breeze */
export function WindIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M9.6 4.4A2 2 0 1 1 11 8H2"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Path
        d="M12.6 19.6A2 2 0 1 0 14 16H2"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Path
        d="M17.1 7.1A3 3 0 1 1 19 13H2"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

/** Yin-yang */
export function YinYangIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="10" stroke={color} strokeWidth={strokeWidth} />
      <Path d="M12 2a5 5 0 0 0 0 10 5 5 0 0 1 0 10" stroke={color} strokeWidth={strokeWidth} />
      <Circle cx="12" cy="7" r="1.2" fill={color} />
      <Circle cx="12" cy="17" r="1.2" stroke={color} strokeWidth={strokeWidth} />
    </Svg>
  );
}

/** Crystal ball / prediction */
export function CrystalBallIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="10" r="8" stroke={color} strokeWidth={strokeWidth} />
      <Path d="M8 20h8" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <Path d="M9 22h6" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <Path d="M9 7c2-1 5 0 6 3" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </Svg>
  );
}

/** Wheat / grain */
export function WheatIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Line
        x1="12"
        y1="22"
        x2="12"
        y2="8"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Path
        d="M9 12c-2-1-3-3-3-5 3 0 5 2 5 4"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Path
        d="M15 12c2-1 3-3 3-5-3 0-5 2-5 4"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Path
        d="M9 8c-2-1-3-3-3-5 3 0 5 2 5 4"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Path
        d="M15 8c2-1 3-3 3-5-3 0-5 2-5 4"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

/** Microscope */
export function MicroscopeIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M14 4l-4 8h5l-2 4"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Circle cx="11" cy="18" r="1" stroke={color} strokeWidth={strokeWidth} />
      <Path d="M6 21h12" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <Path d="M11 19v2" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <Path d="M8 16c-2-1-3-3-3-6" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </Svg>
  );
}

/** DNA helix */
export function DnaIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M8 2c0 4 8 4 8 8s-8 4-8 8 8 4 8 4"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Path
        d="M16 2c0 4-8 4-8 8s8 4 8 8-8 4-8 4"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Line x1="8" y1="6" x2="16" y2="6" stroke={color} strokeWidth={strokeWidth} />
      <Line x1="8" y1="18" x2="16" y2="18" stroke={color} strokeWidth={strokeWidth} />
    </Svg>
  );
}

/** Lotion bottle */
export function LotionIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect x="7" y="8" width="10" height="13" rx="2" stroke={color} strokeWidth={strokeWidth} />
      <Rect x="9" y="4" width="6" height="4" rx="1" stroke={color} strokeWidth={strokeWidth} />
      <Path d="M12 4V2" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <Line
        x1="10"
        y1="14"
        x2="14"
        y2="14"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

/** Blood drop */
export function BloodDropIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 2c-3 5-7 9-7 13a7 7 0 0 0 14 0c0-4-4-8-7-13z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <Path
        d="M12 18a3 3 0 0 1-3-3"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

/** Avocado */
export function AvocadoIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 2c-4 0-7 4-7 9s3 11 7 11 7-6 7-11-3-9-7-9z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <Circle cx="12" cy="14" r="3" stroke={color} strokeWidth={strokeWidth} />
    </Svg>
  );
}

/** Steak / meat */
export function SteakIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M5 8c0-3 3-5 7-5s7 2 7 5c0 5-3 13-7 13S5 13 5 8z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <Path
        d="M10 10c1 0 2 1 2 2s-1 2-2 2"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

/** Milk glass */
export function MilkIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M7 4h10l-1 16H8L7 4z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <Line
        x1="6"
        y1="4"
        x2="18"
        y2="4"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Line x1="8" y1="10" x2="16" y2="10" stroke={color} strokeWidth={strokeWidth} />
    </Svg>
  );
}

/** Candy */
export function CandyIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="5" stroke={color} strokeWidth={strokeWidth} />
      <Path
        d="M7.5 9.5L3 5M16.5 14.5L21 19"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Path
        d="M3 5c0-1.5 1-2 2-1L7.5 9.5"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Path
        d="M21 19c0 1.5-1 2-2 1L16.5 14.5"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

/** Home */
export function HomeIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M3 12l9-9 9 9"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M5 10v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-9"
        stroke={color}
        strokeWidth={strokeWidth}
      />
      <Rect x="9" y="15" width="6" height="6" stroke={color} strokeWidth={strokeWidth} />
    </Svg>
  );
}

/** Sleep / zzz */
export function SleepIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M2 4h6L2 10h6"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M12 8h5l-5 5h5"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M18 2h4l-4 4h4"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/** Chart / stats */
export function ChartIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Line
        x1="3"
        y1="20"
        x2="21"
        y2="20"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Rect x="5" y="12" width="4" height="8" stroke={color} strokeWidth={strokeWidth} />
      <Rect x="10" y="6" width="4" height="14" stroke={color} strokeWidth={strokeWidth} />
      <Rect x="15" y="9" width="4" height="11" stroke={color} strokeWidth={strokeWidth} />
    </Svg>
  );
}

/** Checkmark in square */
export function CheckSquareIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect x="3" y="3" width="18" height="18" rx="2" stroke={color} strokeWidth={strokeWidth} />
      <Polyline
        points="9,12 11,14 15,10"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/** Calendar grid */
export function CalendarIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect x="3" y="4" width="18" height="18" rx="2" stroke={color} strokeWidth={strokeWidth} />
      <Line x1="3" y1="10" x2="21" y2="10" stroke={color} strokeWidth={strokeWidth} />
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
    </Svg>
  );
}

/** Puzzle piece */
export function PuzzleIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M20 9h-1.5a2.5 2.5 0 0 1 0-5H20V2h-6v1.5a2.5 2.5 0 0 1-5 0V2H4v7h1.5a2.5 2.5 0 0 1 0 5H4v8h5v-1.5a2.5 2.5 0 0 1 5 0V22h6v-5h-1.5a2.5 2.5 0 0 1 0-5H20V9z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/** Log out / exit door */
export function LogOutIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Polyline
        points="16,17 21,12 16,7"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Line
        x1="21"
        y1="12"
        x2="9"
        y2="12"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

/** Ruler */
export function RulerIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect x="2" y="8" width="20" height="8" rx="1" stroke={color} strokeWidth={strokeWidth} />
      <Line x1="6" y1="8" x2="6" y2="12" stroke={color} strokeWidth={strokeWidth} />
      <Line x1="10" y1="8" x2="10" y2="14" stroke={color} strokeWidth={strokeWidth} />
      <Line x1="14" y1="8" x2="14" y2="12" stroke={color} strokeWidth={strokeWidth} />
      <Line x1="18" y1="8" x2="18" y2="14" stroke={color} strokeWidth={strokeWidth} />
    </Svg>
  );
}

/** Fork + plate */
export function PlateIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="8" stroke={color} strokeWidth={strokeWidth} />
      <Circle cx="12" cy="12" r="4" stroke={color} strokeWidth={strokeWidth} />
    </Svg>
  );
}

/** Person doctor */
export function DoctorIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="6" r="3" stroke={color} strokeWidth={strokeWidth} />
      <Path
        d="M5 21c0-4 3-7 7-7s7 3 7 7"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Line
        x1="12"
        y1="14"
        x2="12"
        y2="18"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Line
        x1="10"
        y1="16"
        x2="14"
        y2="16"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

/** Hair strands */
export function HairIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M8 3c0 4 -2 8 -2 12a6 6 0 0012 0c0-4-2-8-2-12"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Path d="M10 3c0 3-1 6-1 9" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <Path d="M14 3c0 3 1 6 1 9" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </Svg>
  );
}

/** Bone */
export function BoneIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M17.3 3.7a2.5 2.5 0 013 3L9.7 17.3a2.5 2.5 0 01-3-3z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Circle cx="5.5" cy="18.5" r="1.5" stroke={color} strokeWidth={strokeWidth} />
      <Circle cx="18.5" cy="5.5" r="1.5" stroke={color} strokeWidth={strokeWidth} />
    </Svg>
  );
}

/** Yoga pose */
export function YogaIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="4" r="2" stroke={color} strokeWidth={strokeWidth} />
      <Path d="M12 6v5" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <Path
        d="M8 9l4 2 4-2"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M9 21l3-10 3 10"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/** Salad/bowl with leaf */
export function SaladIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M3 12h18c0 5-4 9-9 9s-9-4-9-9z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path d="M12 3c-2 3-2 6 0 9" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <Path d="M15 4c-1 2-1 5 0 8" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </Svg>
  );
}

/** Broccoli / vegetarian */
export function BroccoliIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="10" cy="8" r="3" stroke={color} strokeWidth={strokeWidth} />
      <Circle cx="14" cy="8" r="3" stroke={color} strokeWidth={strokeWidth} />
      <Circle cx="12" cy="5" r="3" stroke={color} strokeWidth={strokeWidth} />
      <Line
        x1="12"
        y1="11"
        x2="12"
        y2="21"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

/** Apple / fruit */
export function AppleIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 4c-4 0-7 3-7 8s3 8 7 8 7-3 7-8-3-8-7-8z"
        stroke={color}
        strokeWidth={strokeWidth}
      />
      <Path d="M12 2c1 0 2 1 2 2" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <Path d="M10 3c1-1 3-1 4 0" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </Svg>
  );
}

/** Stethoscope */
export function StethoscopeIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M6 10V6a2 2 0 012-2h0a2 2 0 012 2v4"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Path d="M6 10a4 4 0 008 0" stroke={color} strokeWidth={strokeWidth} />
      <Path
        d="M10 14v3a3 3 0 006 0v-2"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Circle cx="18" cy="12" r="2" stroke={color} strokeWidth={strokeWidth} />
    </Svg>
  );
}

/** Lungs */
export function LungsIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M12 4v10" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <Path
        d="M12 8c-3 0-5 2-6 5s-1 5 1 6c1 1 3 0 5-2"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Path
        d="M12 8c3 0 5 2 6 5s1 5-1 6c-1 1-3 0-5-2"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

/** Spa/bubbles */
export function SpaIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="7" cy="12" r="3" stroke={color} strokeWidth={strokeWidth} />
      <Circle cx="17" cy="12" r="3" stroke={color} strokeWidth={strokeWidth} />
      <Circle cx="12" cy="7" r="3" stroke={color} strokeWidth={strokeWidth} />
      <Path d="M12 18c-4 0-7 1-7 3h14c0-2-3-3-7-3z" stroke={color} strokeWidth={strokeWidth} />
    </Svg>
  );
}

/** Needle/acupuncture */
export function NeedleIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Line
        x1="12"
        y1="2"
        x2="12"
        y2="18"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Circle cx="12" cy="20" r="2" stroke={color} strokeWidth={strokeWidth} />
      <Line
        x1="9"
        y1="6"
        x2="15"
        y2="6"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

/** Vitruvian man / body figure */
export function BodyFigureIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="4" r="2.5" stroke={color} strokeWidth={strokeWidth} />
      <Line
        x1="12"
        y1="6.5"
        x2="12"
        y2="15"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Line
        x1="5"
        y1="10"
        x2="19"
        y2="10"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Line
        x1="12"
        y1="15"
        x2="8"
        y2="22"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Line
        x1="12"
        y1="15"
        x2="16"
        y2="22"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

/** Book / reading */
export function BookIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M4 4h6c1 0 2 1 2 2v14c0-1-1-2-2-2H4z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M20 4h-6c-1 0-2 1-2 2v14c0-1 1-2 2-2h6z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/** Group / people */
export function GroupIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="9" cy="7" r="3" stroke={color} strokeWidth={strokeWidth} />
      <Path
        d="M3 21c0-3.5 2.5-6 6-6s6 2.5 6 6"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Circle cx="17" cy="7" r="2.5" stroke={color} strokeWidth={strokeWidth} />
      <Path
        d="M17 12c2 0 4 1.5 4 4"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

/** Dove / peace */
export function DoveIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 7c-3-3-7-2-8 1s1 7 8 12c7-5 9-9 8-12s-5-4-8-1z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/** Notebook / journal */
export function NotebookIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect x="5" y="3" width="14" height="18" rx="2" stroke={color} strokeWidth={strokeWidth} />
      <Line
        x1="9"
        y1="7"
        x2="15"
        y2="7"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Line
        x1="9"
        y1="11"
        x2="15"
        y2="11"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Line
        x1="9"
        y1="15"
        x2="12"
        y2="15"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

/** Scale / balance */
export function ScaleIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Line
        x1="12"
        y1="3"
        x2="12"
        y2="19"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Path
        d="M4 7l8-4 8 4"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M4 7l-1 6h6l-1-6"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M20 7l-1 6h-6l1-6"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Line
        x1="8"
        y1="19"
        x2="16"
        y2="19"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

/** Lightning / energy */
export function LightningIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Polyline
        points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/** Foam roller / stretch recovery */
export function FoamRollerIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect x="3" y="8" width="18" height="8" rx="4" stroke={color} strokeWidth={strokeWidth} />
      <Line x1="8" y1="8" x2="8" y2="16" stroke={color} strokeWidth={strokeWidth} />
      <Line x1="12" y1="8" x2="12" y2="16" stroke={color} strokeWidth={strokeWidth} />
      <Line x1="16" y1="8" x2="16" y2="16" stroke={color} strokeWidth={strokeWidth} />
    </Svg>
  );
}

/** Pig / pork */
export function PigIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="7" stroke={color} strokeWidth={strokeWidth} />
      <Circle cx="10" cy="10" r="1" fill={color} />
      <Circle cx="14" cy="10" r="1" fill={color} />
      <Rect x="10" y="12" width="4" height="3" rx="1.5" stroke={color} strokeWidth={strokeWidth} />
    </Svg>
  );
}

/** Sleep event / zzz */
export function SleepEventIcon({
  size = d.size,
  color = d.color,
  strokeWidth = d.strokeWidth,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M3 4h6L3 10h6"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M13 8h4l-4 4h4"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M17 2h3l-3 3h3"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M4 18c0-2.5 2-4 4-4h8c2 0 4 1.5 4 4v2H4z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}
