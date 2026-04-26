/**
 * Default brand palette — neutral gray + purple brand (hue 290-296).
 *
 * Neutral is pure achromatic gray (chroma 0). `brand` follows the approved
 * `primary-light = oklch(0.56 0.24 296)`, `primary-dark = oklch(0.72 0.17 290)`.
 *
 * Note: "brand" here is the raw hue scale. The semantic `accent` role
 * (shadcn-style neutral hover surface) maps to `neutral[100]/[800]`, not this.
 */
export const defaultPalette = {
  neutral: {
    0: 'oklch(1 0 0)',
    50: 'oklch(0.985 0 0)',
    100: 'oklch(0.97 0 0)',
    200: 'oklch(0.92 0 0)',
    300: 'oklch(0.87 0 0)',
    400: 'oklch(0.71 0 0)',
    500: 'oklch(0.56 0 0)',
    600: 'oklch(0.44 0 0)',
    700: 'oklch(0.37 0 0)',
    800: 'oklch(0.27 0 0)',
    900: 'oklch(0.21 0 0)',
    950: 'oklch(0.15 0 0)',
    1000: 'oklch(0 0 0)',
  },
  brand: {
    50: 'oklch(0.97 0.02 292)',
    100: 'oklch(0.94 0.04 292)',
    200: 'oklch(0.89 0.07 291)',
    300: 'oklch(0.82 0.11 290)',
    400: 'oklch(0.72 0.17 290)',
    500: 'oklch(0.63 0.22 293)',
    600: 'oklch(0.56 0.24 296)',
    700: 'oklch(0.49 0.23 298)',
    800: 'oklch(0.42 0.19 300)',
    900: 'oklch(0.36 0.14 300)',
    950: 'oklch(0.26 0.09 300)',
  },
} as const;
