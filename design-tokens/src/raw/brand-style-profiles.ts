import type { ElevationKey } from './elevation';
import type { BrandName } from './palettes';
import type { radii } from './radii';
import type { spacing } from './spacing';
import type { fontSizes, lineHeights } from './typography';

/**
 * Brand style profiles are non-color foundation overrides used to validate
 * that approved themes can change visual language beyond palette swaps.
 *
 * They intentionally operate on shared token keys (`--radius-md`,
 * `--spacing-4`, `--font-size-sm`, etc.) rather than introducing component-local
 * one-offs. Recipes keep referencing governed classes (`rounded-md`, `p-4`,
 * `text-sm`); the active brand changes what those token keys resolve to.
 */
type TokenOverride<T extends Record<string, string>> = Partial<Record<keyof T, string>>;

export interface BrandStyleProfile {
  readonly radius?: TokenOverride<typeof radii>;
  readonly spacing?: TokenOverride<typeof spacing>;
  readonly fontSizes?: TokenOverride<typeof fontSizes>;
  readonly lineHeights?: TokenOverride<typeof lineHeights>;
  readonly shadow?: Partial<Record<ElevationKey, string>>;
}

export const brandStyleProfiles: Readonly<Record<BrandName, BrandStyleProfile>> = {
  default: {},
  calm: {
    radius: {
      sm: '0.375rem',
      md: '0.75rem',
      lg: '1.25rem',
      xl: '1.75rem',
      '2xl': '2.25rem',
    },
    spacing: {
      1: '0.3125rem',
      2: '0.625rem',
      3: '0.875rem',
      4: '1.25rem',
      5: '1.5rem',
      6: '1.875rem',
      8: '2.5rem',
      10: '3rem',
      12: '3.5rem',
      16: '4.5rem',
      20: '5.5rem',
    },
    fontSizes: {
      xs: '0.8125rem',
      sm: '0.9375rem',
      base: '1.0625rem',
      lg: '1.25rem',
      xl: '1.375rem',
      '2xl': '1.625rem',
      '3xl': '2rem',
      '4xl': '2.5rem',
    },
    lineHeights: {
      tight: '1.28',
      snug: '1.42',
      normal: '1.6',
      relaxed: '1.75',
    },
    shadow: {
      1: '0 6px 18px -10px rgb(20 60 80 / 0.18)',
      2: '0 14px 32px -16px rgb(20 60 80 / 0.22)',
      3: '0 24px 48px -22px rgb(20 60 80 / 0.26)',
    },
  },
  vibrant: {
    radius: {
      sm: '0.125rem',
      md: '0.25rem',
      lg: '0.375rem',
      xl: '0.5rem',
      '2xl': '0.75rem',
    },
    spacing: {
      1: '0.1875rem',
      2: '0.375rem',
      3: '0.625rem',
      4: '0.875rem',
      5: '1rem',
      6: '1.25rem',
      8: '1.75rem',
      10: '2.25rem',
      12: '2.75rem',
      16: '3.5rem',
      20: '4.5rem',
    },
    fontSizes: {
      xs: '0.6875rem',
      sm: '0.8125rem',
      base: '0.9375rem',
      lg: '1.0625rem',
      xl: '1.1875rem',
      '2xl': '1.375rem',
      '3xl': '1.75rem',
      '4xl': '2.125rem',
    },
    lineHeights: {
      tight: '1.12',
      snug: '1.25',
      normal: '1.4',
      relaxed: '1.52',
    },
    shadow: {
      1: '0 2px 0 0 rgb(80 30 20 / 0.18)',
      2: '0 5px 0 -1px rgb(80 30 20 / 0.22)',
      3: '0 9px 0 -2px rgb(80 30 20 / 0.26)',
    },
  },
  'health-creator': {
    radius: {
      sm: '0.375rem',
      md: '0.625rem',
      lg: '1rem',
      xl: '1.25rem',
      '2xl': '1.75rem',
    },
    spacing: {
      1: '0.25rem',
      2: '0.5rem',
      3: '0.75rem',
      4: '1rem',
      5: '1.25rem',
      6: '1.5rem',
      8: '2rem',
      10: '2.5rem',
      12: '3rem',
      16: '4rem',
      20: '5rem',
    },
    fontSizes: {
      xs: '0.75rem',
      sm: '0.875rem',
      base: '1rem',
      lg: '1.125rem',
      xl: '1.25rem',
      '2xl': '1.5rem',
      '3xl': '1.875rem',
      '4xl': '2.25rem',
    },
    lineHeights: {
      tight: '1.2',
      snug: '1.35',
      normal: '1.5',
      relaxed: '1.65',
    },
    shadow: {
      1: '0 4px 14px -10px rgb(22 70 36 / 0.20)',
      2: '0 12px 28px -18px rgb(22 70 36 / 0.24)',
      3: '0 22px 44px -24px rgb(22 70 36 / 0.28)',
    },
  },
} as const;
