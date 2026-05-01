/**
 * Typography raw tokens.
 *
 * `fontFamilies` is brand-keyed — each brand owns its type voice:
 *  - default  : Inter (neutral geometric sans)
 *  - calm     : Fraunces (editorial serif) for headings + Inter for body
 *  - vibrant  : Plus Jakarta Sans (expressive sans) for both
 *  - health-creator : Inter (clean wellness UI sans) for both
 *
 * Size/line-height/weight/letter-spacing scales are brand-invariant — only the
 * face changes between brands, not the rhythm.
 */

import type { BrandName } from './palettes';

export interface FontFamilySlots {
  /** Headings, titles, large display text */
  heading: string;
  /** Body text, paragraphs, UI labels */
  body: string;
  /** Monospace — code, kbd, tabular numerics */
  mono: string;
}

const SYSTEM_SANS_FALLBACK =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';
const SYSTEM_MONO_FALLBACK =
  'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace';

export const fontFamilies: Record<BrandName, FontFamilySlots> = {
  default: {
    heading: `"Inter", ${SYSTEM_SANS_FALLBACK}`,
    body: `"Inter", ${SYSTEM_SANS_FALLBACK}`,
    mono: SYSTEM_MONO_FALLBACK,
  },
  calm: {
    heading: `"Fraunces", Georgia, "Times New Roman", serif`,
    body: `"Inter", ${SYSTEM_SANS_FALLBACK}`,
    mono: SYSTEM_MONO_FALLBACK,
  },
  vibrant: {
    heading: `"Plus Jakarta Sans", ${SYSTEM_SANS_FALLBACK}`,
    body: `"Plus Jakarta Sans", ${SYSTEM_SANS_FALLBACK}`,
    mono: SYSTEM_MONO_FALLBACK,
  },
  'health-creator': {
    heading: `"Inter", ${SYSTEM_SANS_FALLBACK}`,
    body: `"Inter", ${SYSTEM_SANS_FALLBACK}`,
    mono: SYSTEM_MONO_FALLBACK,
  },
};

export const fontSizes = {
  xs: '0.75rem',
  sm: '0.875rem',
  base: '1rem',
  lg: '1.125rem',
  xl: '1.25rem',
  '2xl': '1.5rem',
  '3xl': '1.875rem',
  '4xl': '2.25rem',
} as const;

export const fontWeights = {
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
} as const;

export const lineHeights = {
  tight: '1.2',
  snug: '1.35',
  normal: '1.5',
  relaxed: '1.65',
  loose: '1.8',
} as const;

export const letterSpacing = {
  tighter: '-0.02em',
  tight: '-0.01em',
  normal: '0em',
  wide: '0.01em',
  wider: '0.02em',
  widest: '0.08em',
} as const;
