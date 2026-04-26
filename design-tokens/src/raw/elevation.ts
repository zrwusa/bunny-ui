/**
 * Elevation scale — 6 levels (0-5) with paired web + native representations.
 *
 * `web` emits a CSS box-shadow string. `native` emits React Native style props:
 *   iOS  → shadowColor, shadowOffset, shadowOpacity, shadowRadius
 *   Android → elevation
 *
 * Level 0 is explicit so components can "cancel" elevation without forking logic.
 */

export interface NativeShadow {
  shadowColor: string;
  shadowOffset: { width: number; height: number };
  shadowOpacity: number;
  shadowRadius: number;
  /** Android-only. iOS ignores this prop. */
  elevation: number;
}

export interface ElevationToken {
  web: string;
  native: NativeShadow;
}

const BLACK = '#000000';

export const elevation = {
  0: {
    web: 'none',
    native: {
      shadowColor: BLACK,
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0,
      shadowRadius: 0,
      elevation: 0,
    },
  },
  1: {
    web: '0 1px 2px 0 rgb(0 0 0 / 0.06)',
    native: {
      shadowColor: BLACK,
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.06,
      shadowRadius: 2,
      elevation: 1,
    },
  },
  2: {
    web: '0 4px 8px -2px rgb(0 0 0 / 0.10), 0 2px 4px -2px rgb(0 0 0 / 0.06)',
    native: {
      shadowColor: BLACK,
      shadowOffset: { width: 0, height: 3 },
      shadowOpacity: 0.1,
      shadowRadius: 6,
      elevation: 3,
    },
  },
  3: {
    web: '0 12px 20px -4px rgb(0 0 0 / 0.12), 0 6px 8px -4px rgb(0 0 0 / 0.08)',
    native: {
      shadowColor: BLACK,
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.12,
      shadowRadius: 12,
      elevation: 6,
    },
  },
  4: {
    web: '0 24px 36px -8px rgb(0 0 0 / 0.18), 0 12px 16px -8px rgb(0 0 0 / 0.10)',
    native: {
      shadowColor: BLACK,
      shadowOffset: { width: 0, height: 12 },
      shadowOpacity: 0.18,
      shadowRadius: 24,
      elevation: 12,
    },
  },
  5: {
    web: '0 40px 60px -12px rgb(0 0 0 / 0.25), 0 20px 24px -12px rgb(0 0 0 / 0.15)',
    native: {
      shadowColor: BLACK,
      shadowOffset: { width: 0, height: 20 },
      shadowOpacity: 0.25,
      shadowRadius: 40,
      elevation: 20,
    },
  },
} as const satisfies Record<0 | 1 | 2 | 3 | 4 | 5, ElevationToken>;

export type ElevationKey = keyof typeof elevation;
