import { elevation } from '@bunny-ui/design-tokens';
import * as React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { useTheme } from '../theme';
import { Text } from './text';

const DEFAULT_THUMB_SIZE = 44;

export interface SliderMark {
  value: number;
  label: string;
}

export interface ContinuousSliderProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  marks?: SliderMark[];
  formatValue?: (value: number) => string;
  thumbSize?: number;
  trackColor?: string;
  fillColor?: string;
  thumbColor?: string;
  onDragStart?: () => void;
  onDragEnd?: () => void;
  hideValue?: boolean;
}

export function ContinuousSlider({
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  marks,
  formatValue,
  thumbSize = DEFAULT_THUMB_SIZE,
  trackColor,
  fillColor,
  thumbColor,
  onDragStart,
  onDragEnd,
  hideValue,
}: ContinuousSliderProps) {
  const {
    theme: { colors },
  } = useTheme();
  const resolvedTrackColor = trackColor ?? colors.border;
  const resolvedFillColor = fillColor ?? colors.primary;
  const resolvedThumbColor = thumbColor ?? colors.primary;
  const [dragVal, setDragVal] = React.useState<number | null>(null);
  const display = dragVal ?? value;
  const range = max - min;
  const pct = range > 0 ? Math.min(Math.max((display - min) / range, 0), 1) : 0;
  const trackRef = React.useRef({ x: 0, width: 0 });
  const lastSentRef = React.useRef<number>(value);

  const posToValue = React.useCallback(
    (pageX: number) => {
      const { x, width } = trackRef.current;
      if (width <= 0) return min;
      const raw = Math.max(0, Math.min(1, (pageX - x) / width));
      const continuous = min + raw * range;
      return step > 0 ? Math.round(continuous / step) * step : Math.round(continuous);
    },
    [max, min, range, step]
  );

  const displayText = formatValue ? formatValue(display) : `${display}`;

  return (
    <View className="gap-1.5">
      {!hideValue ? (
        <View className="flex-row justify-end px-1">
          <Text size="sm" weight="bold" style={{ color: resolvedFillColor }}>
            {displayText}
          </Text>
        </View>
      ) : null}

      <View
        ref={(ref: any) => {
          if (!ref) return;
          const measure = () => {
            if (ref.getBoundingClientRect) {
              const rect = ref.getBoundingClientRect();
              trackRef.current = { x: rect.left, width: rect.width };
            } else if (ref.measureInWindow) {
              ref.measureInWindow((px: number, _py: number, w: number) => {
                trackRef.current = { x: px, width: w };
              });
            }
          };
          requestAnimationFrame?.(measure) ?? setTimeout(measure, 50);
        }}
        style={{
          height: thumbSize + 16,
          marginHorizontal: thumbSize / 2,
          justifyContent: 'center',
          position: 'relative',
        }}
        onStartShouldSetResponder={() => true}
        onMoveShouldSetResponder={() => true}
        onResponderGrant={(e) => {
          onDragStart?.();
          lastSentRef.current = value;
          const nextValue = posToValue(e.nativeEvent.pageX);
          setDragVal(nextValue);
          if (nextValue !== lastSentRef.current) {
            lastSentRef.current = nextValue;
            onChange(nextValue);
          }
        }}
        onResponderMove={(e) => {
          const nextValue = posToValue(e.nativeEvent.pageX);
          if (nextValue !== lastSentRef.current) {
            setDragVal(nextValue);
            lastSentRef.current = nextValue;
            onChange(nextValue);
          }
        }}
        onResponderRelease={(e) => {
          const nextValue = posToValue(e.nativeEvent.pageX);
          setDragVal(null);
          if (nextValue !== lastSentRef.current) {
            lastSentRef.current = nextValue;
            onChange(nextValue);
          }
          onDragEnd?.();
        }}
        onResponderTerminate={() => {
          setDragVal(null);
          onDragEnd?.();
        }}
      >
        <View
          className="absolute left-0 right-0 h-1.5 rounded-full"
          style={{ backgroundColor: resolvedTrackColor }}
        />
        <View
          className="absolute left-0 h-1.5 rounded-full"
          style={{ width: `${pct * 100}%`, backgroundColor: resolvedFillColor }}
        />
        <View
          pointerEvents="none"
          style={{
            position: 'absolute',
            left: `${pct * 100}%`,
            width: thumbSize,
            height: thumbSize,
            borderRadius: thumbSize / 2,
            marginLeft: -thumbSize / 2,
            top: -(thumbSize - 56) / 2,
            backgroundColor: resolvedThumbColor,
            borderWidth: 3,
            borderColor: colors.card,
            ...elevation[3].native,
          }}
        />
        {marks?.map((mark) => {
          const markPct = range > 0 ? ((mark.value - min) / range) * 100 : 0;
          return (
            <View
              key={mark.value}
              className="absolute top-12 h-3 w-0.5 rounded-full"
              style={{
                left: `${markPct}%`,
                marginLeft: -1,
                backgroundColor: colors.border,
              }}
              pointerEvents="none"
            />
          );
        })}
      </View>

      {marks && marks.length > 0 ? (
        <View style={{ position: 'relative', height: 24, marginHorizontal: thumbSize / 2 }}>
          {marks.map((mark) => {
            const markPct = range > 0 ? ((mark.value - min) / range) * 100 : 0;
            return (
              <TouchableOpacity
                key={mark.value}
                style={{
                  position: 'absolute',
                  left: `${markPct}%`,
                  transform: [{ translateX: '-50%' as unknown as number }],
                }}
                onPress={() => onChange(mark.value)}
                activeOpacity={0.7}
              >
                <Text className="text-center underline" size="xs" tone="muted">
                  {mark.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      ) : null}
    </View>
  );
}
