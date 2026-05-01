import type { Density } from '../themes/dimensions';
import type { spacing } from './spacing';
import type { fontSizes, lineHeights } from './typography';

type TokenOverride<T extends Record<string, string>> = Partial<Record<keyof T, string>>;

/**
 * Density style profiles are global rhythm overrides layered after brand style
 * profiles. Recipes keep using governed token keys (`p-4`, `gap-2`, `text-sm`);
 * the active density changes what those keys resolve to.
 */
export interface DensityStyleProfile {
  readonly spacing?: TokenOverride<typeof spacing>;
  readonly fontSizes?: TokenOverride<typeof fontSizes>;
  readonly lineHeights?: TokenOverride<typeof lineHeights>;
}

export const densityStyleProfiles: Readonly<Record<Density, DensityStyleProfile>> = {
  comfortable: {},
  compact: {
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
  },
  spacious: {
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
  },
} as const;
