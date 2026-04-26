/**
 * Vibrant brand palette — warm-tinted neutrals + orange brand (hue 30-45).
 *
 * Neutral carries a warm hue tint (hue 50, chroma ~0.01). `brand` follows the approved
 * `primary-light = oklch(0.68 0.20 35)`, `primary-dark = oklch(0.78 0.16 40)`.
 */
export const vibrantPalette = {
  neutral: {
    0: 'oklch(1 0 0)',
    50: 'oklch(0.985 0.003 50)',
    100: 'oklch(0.97 0.006 50)',
    200: 'oklch(0.92 0.009 50)',
    300: 'oklch(0.87 0.011 50)',
    400: 'oklch(0.71 0.013 50)',
    500: 'oklch(0.56 0.014 50)',
    600: 'oklch(0.44 0.015 50)',
    700: 'oklch(0.37 0.014 50)',
    800: 'oklch(0.27 0.012 50)',
    900: 'oklch(0.21 0.010 50)',
    950: 'oklch(0.15 0.008 50)',
    1000: 'oklch(0 0 0)',
  },
  brand: {
    50: 'oklch(0.97 0.03 50)',
    100: 'oklch(0.94 0.05 48)',
    200: 'oklch(0.89 0.08 45)',
    300: 'oklch(0.83 0.13 42)',
    400: 'oklch(0.78 0.16 40)',
    500: 'oklch(0.73 0.18 38)',
    600: 'oklch(0.68 0.20 35)',
    700: 'oklch(0.58 0.19 32)',
    800: 'oklch(0.48 0.16 30)',
    900: 'oklch(0.40 0.12 28)',
    950: 'oklch(0.29 0.08 28)',
  },
} as const;
