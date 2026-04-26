/**
 * Motion tokens — durations (ms) and easing curves.
 *
 * Durations follow Material/Fluent-style naming: instant/fast/base/slow/slower.
 * Easings match Material 3 emphasized-motion recommendations.
 *
 * Values are emitted as strings for CSS (e.g. `200ms`, `cubic-bezier(...)`).
 * The numeric-ms version is separately exported for native (Animated API needs numbers).
 */

export const durationMs = {
  instant: 0,
  fast: 120,
  base: 200,
  slow: 300,
  slower: 500,
} as const;

export const duration = {
  instant: '0ms',
  fast: '120ms',
  base: '200ms',
  slow: '300ms',
  slower: '500ms',
} as const;

export const easing = {
  /** Default for most UI transitions — balanced in/out. */
  standard: 'cubic-bezier(0.2, 0, 0, 1)',
  /** Attention-grabbing — slow start, fast finish. */
  emphasized: 'cubic-bezier(0.3, 0, 0, 1)',
  /** Incoming elements — starts fast, eases out. */
  decelerate: 'cubic-bezier(0, 0, 0, 1)',
  /** Outgoing elements — eases in, exits fast. */
  accelerate: 'cubic-bezier(0.3, 0, 1, 1)',
  /** No curve — for linear progress / stepped animations. */
  linear: 'cubic-bezier(0, 0, 1, 1)',
} as const;

export type DurationKey = keyof typeof duration;
export type EasingKey = keyof typeof easing;
