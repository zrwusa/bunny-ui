import {
  type ColorRole,
  componentRecipes,
  componentSemantics,
  elevation,
} from '@bunny-ui/design-tokens';
import * as React from 'react';
import { TouchableOpacity, type ViewProps } from 'react-native';
import { cn } from '../internal/cn';
import { View } from '../primitives';
import { Text } from './text';

export interface SliderMark {
  value: number;
  label: string;
}

interface SliderContextValue {
  value: number;
  display: number;
  min: number;
  max: number;
  step: number;
  pct: number;
  range: number;
  onValueChange: (value: number) => void;
  onDragStart?: () => void;
  onDragEnd?: () => void;
  trackRef: React.MutableRefObject<{ x: number; width: number }>;
  lastSentRef: React.MutableRefObject<number>;
  setDragVal: (value: number | null) => void;
  posToValue: (pageX: number) => number;
}

const SliderContext = React.createContext<SliderContextValue | null>(null);

function useSliderContext(component: string) {
  const context = React.useContext(SliderContext);
  if (!context) {
    throw new Error(`${component} must be rendered inside <Slider.Root />`);
  }
  return context;
}

export interface SliderRootProps extends ViewProps {
  value: number;
  onValueChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  onDragStart?: () => void;
  onDragEnd?: () => void;
}

const c = componentRecipes.slider;
const s = componentSemantics.slider;

function resolveSliderBgClass(role: ColorRole) {
  switch (role) {
    case 'primary':
      return 'bg-primary';
    case 'border':
      return 'bg-border';
    case 'card':
      return 'bg-card';
    default:
      return 'bg-background';
  }
}

function resolveSliderBorderClass(role: ColorRole) {
  switch (role) {
    case 'card':
      return 'border-card';
    case 'primary':
      return 'border-primary';
    case 'border':
      return 'border-border';
    default:
      return 'border-border';
  }
}

function resolveSliderTextClass(role: ColorRole) {
  switch (role) {
    case 'primary':
      return 'text-primary';
    case 'primary-accent':
      return 'text-primary-accent';
    case 'muted-foreground':
      return 'text-muted-foreground';
    default:
      return 'text-foreground';
  }
}

function SliderRoot({
  value,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  onDragStart,
  onDragEnd,
  className,
  children,
  ...props
}: SliderRootProps) {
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
    [min, range, step]
  );

  const context = React.useMemo<SliderContextValue>(
    () => ({
      value,
      display,
      min,
      max,
      step,
      pct,
      range,
      onValueChange,
      onDragStart,
      onDragEnd,
      trackRef,
      lastSentRef,
      setDragVal,
      posToValue,
    }),
    [value, display, min, max, step, pct, range, onValueChange, onDragStart, onDragEnd, posToValue]
  );

  return (
    <SliderContext.Provider value={context}>
      <View className={cn(c.rootGap, className)} {...props}>
        {children}
      </View>
    </SliderContext.Provider>
  );
}

export interface SliderValueProps {
  formatValue?: (value: number) => string;
}

function SliderValue({ formatValue }: SliderValueProps) {
  const { display } = useSliderContext('Slider.Value');
  const displayText = formatValue ? formatValue(display) : `${display}`;
  const valueClassName = resolveSliderTextClass(s.valueFg);

  return (
    <View className={c.valueRowClassName}>
      <Text className={valueClassName} size="sm" weight="bold">
        {displayText}
      </Text>
    </View>
  );
}

export interface SliderTrackProps extends ViewProps {}

function SliderTrack({ className, children, style, ...props }: SliderTrackProps) {
  const {
    value,
    onValueChange,
    onDragStart,
    onDragEnd,
    trackRef,
    lastSentRef,
    setDragVal,
    posToValue,
  } = useSliderContext('Slider.Track');

  return (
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
      className={className}
      style={[
        {
          height: c.thumbSize + c.thumbTouchInset,
          marginHorizontal: c.thumbSize / 2,
          justifyContent: 'center',
          position: 'relative',
        },
        style,
      ]}
      onStartShouldSetResponder={() => true}
      onMoveShouldSetResponder={() => true}
      onResponderGrant={(e) => {
        onDragStart?.();
        lastSentRef.current = value;
        const nextValue = posToValue(e.nativeEvent.pageX);
        setDragVal(nextValue);
        if (nextValue !== lastSentRef.current) {
          lastSentRef.current = nextValue;
          onValueChange(nextValue);
        }
      }}
      onResponderMove={(e) => {
        const nextValue = posToValue(e.nativeEvent.pageX);
        if (nextValue !== lastSentRef.current) {
          setDragVal(nextValue);
          lastSentRef.current = nextValue;
          onValueChange(nextValue);
        }
      }}
      onResponderRelease={(e) => {
        const nextValue = posToValue(e.nativeEvent.pageX);
        setDragVal(null);
        if (nextValue !== lastSentRef.current) {
          lastSentRef.current = nextValue;
          onValueChange(nextValue);
        }
        onDragEnd?.();
      }}
      onResponderTerminate={() => {
        setDragVal(null);
        onDragEnd?.();
      }}
      {...props}
    >
      {children}
    </View>
  );
}

function SliderRail() {
  return (
    <View
      className={cn('absolute left-0 right-0', resolveSliderBgClass(s.trackBg))}
      style={{
        height: c.trackHeight,
        borderRadius: c.trackRadius,
      }}
    />
  );
}

function SliderRange() {
  const { pct } = useSliderContext('Slider.Range');

  return (
    <View
      className={cn('absolute left-0', resolveSliderBgClass(s.fillBg))}
      style={{
        width: `${pct * 100}%`,
        height: c.trackHeight,
        borderRadius: c.trackRadius,
      }}
    />
  );
}

function SliderThumb() {
  const { pct } = useSliderContext('Slider.Thumb');

  return (
    <View
      className={cn(resolveSliderBgClass(s.thumbBg), resolveSliderBorderClass(s.thumbBorder))}
      pointerEvents="none"
      style={{
        position: 'absolute',
        left: `${pct * 100}%`,
        width: c.thumbSize,
        height: c.thumbSize,
        borderRadius: c.thumbSize / 2,
        marginLeft: -c.thumbSize / 2,
        top: c.thumbTouchInset / 2,
        borderWidth: c.thumbBorderWidth,
        ...elevation[c.thumbElevation].native,
      }}
    />
  );
}

export interface SliderMarksProps {
  marks?: SliderMark[];
}

function SliderMarks({ marks }: SliderMarksProps) {
  const { min, range } = useSliderContext('Slider.Marks');

  return (
    <>
      {marks?.map((mark) => {
        const markPct = range > 0 ? ((mark.value - min) / range) * 100 : 0;
        return (
          <View
            key={mark.value}
            className={cn('absolute', resolveSliderBgClass(s.markBg))}
            style={{
              top: c.markTop,
              left: `${markPct}%`,
              width: c.markWidth,
              height: c.markHeight,
              borderRadius: c.markRadius,
              marginLeft: -c.markWidth / 2,
            }}
            pointerEvents="none"
          />
        );
      })}
    </>
  );
}

function SliderMarkLabels({ marks }: SliderMarksProps) {
  const { min, range, onValueChange } = useSliderContext('Slider.MarkLabels');
  const markLabelClassName = resolveSliderTextClass(s.markLabelFg);

  if (!marks || marks.length === 0) return null;

  return (
    <View
      style={{
        position: 'relative',
        height: c.markLabelHeight,
        marginHorizontal: c.thumbSize / 2,
      }}
    >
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
            onPress={() => onValueChange(mark.value)}
            activeOpacity={0.7}
          >
            <Text className={cn(c.markLabelClassName, markLabelClassName)} size="xs">
              {mark.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

export const Slider = Object.assign(SliderRoot, {
  Root: SliderRoot,
  Value: SliderValue,
  Track: SliderTrack,
  Rail: SliderRail,
  Range: SliderRange,
  Thumb: SliderThumb,
  Marks: SliderMarks,
  MarkLabels: SliderMarkLabels,
});

export interface ContinuousSliderProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  marks?: SliderMark[];
  formatValue?: (value: number) => string;
  onDragStart?: () => void;
  onDragEnd?: () => void;
  hideValue?: boolean;
}

/**
 * @deprecated Use the compound `Slider` API for new code.
 */
export function ContinuousSlider({
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  marks,
  formatValue,
  onDragStart,
  onDragEnd,
  hideValue,
}: ContinuousSliderProps) {
  return (
    <Slider.Root
      value={value}
      onValueChange={onChange}
      min={min}
      max={max}
      step={step}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
    >
      {!hideValue ? <Slider.Value formatValue={formatValue} /> : null}
      <Slider.Track>
        <Slider.Rail />
        <Slider.Range />
        <Slider.Thumb />
        <Slider.Marks marks={marks} />
      </Slider.Track>
      <Slider.MarkLabels marks={marks} />
    </Slider.Root>
  );
}
