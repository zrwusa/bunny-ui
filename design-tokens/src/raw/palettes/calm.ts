/**
 * Calm brand palette — cool-tinted neutrals + teal brand (hue 195-205).
 *
 * Neutral carries a subtle cool hue tint (hue 220, chroma ~0.01) — pure gray would
 * feel visually out of place next to a teal brand. `brand` follows the approved
 * `primary-light = oklch(0.55 0.12 200)`, `primary-dark = oklch(0.72 0.10 200)`.
 */
export const calmPalette = {
  neutral: {
    0: 'oklch(1 0 0)',
    50: 'oklch(0.985 0.003 220)',
    100: 'oklch(0.97 0.005 220)',
    200: 'oklch(0.92 0.008 220)',
    300: 'oklch(0.87 0.010 220)',
    400: 'oklch(0.71 0.012 220)',
    500: 'oklch(0.56 0.014 220)',
    600: 'oklch(0.44 0.015 220)',
    700: 'oklch(0.37 0.016 220)',
    800: 'oklch(0.27 0.014 220)',
    900: 'oklch(0.21 0.012 220)',
    950: 'oklch(0.15 0.010 220)',
    1000: 'oklch(0 0 0)',
  },
  brand: {
    50: 'oklch(0.97 0.02 200)',
    100: 'oklch(0.94 0.03 200)',
    200: 'oklch(0.89 0.05 200)',
    300: 'oklch(0.81 0.08 200)',
    400: 'oklch(0.72 0.10 200)',
    500: 'oklch(0.64 0.11 200)',
    600: 'oklch(0.55 0.12 200)',
    700: 'oklch(0.47 0.11 202)',
    800: 'oklch(0.39 0.09 204)',
    900: 'oklch(0.33 0.07 205)',
    950: 'oklch(0.24 0.05 205)',
  },
} as const;
