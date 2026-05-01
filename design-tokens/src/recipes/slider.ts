/** Governed Slider recipe — continuous numeric input control. */
export const sliderRecipe = {
  rootGap: 'gap-1.5',
  valueRowClassName: 'flex-row justify-end px-1',
  trackHeight: 6,
  trackRadius: 999,
  thumbSize: 44,
  thumbTouchInset: 16,
  thumbBorderWidth: 3,
  markWidth: 2,
  markHeight: 12,
  markRadius: 999,
  markTop: 48,
  markLabelHeight: 24,
  markLabelClassName: 'text-center underline',
  thumbElevation: 3,
} as const;

export type SliderRecipe = typeof sliderRecipe;
