/**
 * Health Creator brand palette — soft wellness neutrals + fresh green brand.
 *
 * The raw brand scale is based on the current Health Creator visual direction:
 * light-background-first, white cards, soft grey neutrals, and green health
 * accents around the historical `#7CB342` / `#8BC34A` family. Semantic primary
 * action surfaces are selected separately by brand-role strategy so raw brand
 * material can remain expressive without sacrificing label contrast.
 */
export const healthCreatorPalette = {
  neutral: {
    0: 'oklch(1 0 0)',
    50: 'oklch(0.985 0.004 140)',
    100: 'oklch(0.965 0.006 140)',
    200: 'oklch(0.925 0.008 140)',
    300: 'oklch(0.875 0.010 140)',
    400: 'oklch(0.72 0.012 140)',
    500: 'oklch(0.57 0.014 140)',
    600: 'oklch(0.45 0.015 140)',
    700: 'oklch(0.37 0.014 140)',
    800: 'oklch(0.28 0.012 140)',
    900: 'oklch(0.21 0.010 140)',
    950: 'oklch(0.15 0.008 140)',
    1000: 'oklch(0 0 0)',
  },
  brand: {
    50: 'oklch(0.975 0.025 135)',
    100: 'oklch(0.945 0.045 135)',
    200: 'oklch(0.89 0.075 135)',
    300: 'oklch(0.82 0.115 135)',
    400: 'oklch(0.74 0.145 135)',
    500: 'oklch(0.66 0.16 135)',
    600: 'oklch(0.58 0.15 135)',
    700: 'oklch(0.49 0.13 135)',
    800: 'oklch(0.40 0.10 135)',
    900: 'oklch(0.33 0.075 135)',
    950: 'oklch(0.24 0.05 135)',
  },
} as const;
