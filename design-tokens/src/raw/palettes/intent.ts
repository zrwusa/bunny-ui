/**
 * Shared intent/domain palettes.
 *
 * These are brand-adjacent but not brand-owned hues: success/warning/concern
 * express product state, while chart roles express health-domain metric zones.
 * They intentionally stay separate from `destructive` so a red chart band does
 * not imply a destructive UI action.
 */
export const intentPalettes = {
  success: {
    50: 'oklch(0.97 0.03 145)',
    100: 'oklch(0.93 0.06 145)',
    200: 'oklch(0.86 0.10 145)',
    300: 'oklch(0.77 0.14 145)',
    400: 'oklch(0.68 0.16 145)',
    500: 'oklch(0.58 0.15 145)',
    600: 'oklch(0.48 0.13 145)',
    700: 'oklch(0.40 0.10 145)',
    800: 'oklch(0.32 0.08 145)',
    900: 'oklch(0.25 0.06 145)',
    950: 'oklch(0.18 0.04 145)',
  },
  warning: {
    50: 'oklch(0.98 0.03 82)',
    100: 'oklch(0.95 0.06 82)',
    200: 'oklch(0.90 0.10 82)',
    300: 'oklch(0.84 0.14 78)',
    400: 'oklch(0.76 0.16 72)',
    500: 'oklch(0.66 0.15 66)',
    600: 'oklch(0.54 0.13 60)',
    700: 'oklch(0.44 0.11 55)',
    800: 'oklch(0.34 0.08 50)',
    900: 'oklch(0.27 0.06 48)',
    950: 'oklch(0.20 0.04 48)',
  },
  concern: {
    50: 'oklch(0.97 0.025 18)',
    100: 'oklch(0.94 0.045 18)',
    200: 'oklch(0.88 0.075 18)',
    300: 'oklch(0.79 0.12 20)',
    400: 'oklch(0.68 0.17 22)',
    500: 'oklch(0.58 0.20 24)',
    600: 'oklch(0.49 0.18 25)',
    700: 'oklch(0.41 0.15 27)',
    800: 'oklch(0.33 0.11 28)',
    900: 'oklch(0.26 0.08 28)',
    950: 'oklch(0.19 0.05 28)',
  },
  info: {
    50: 'oklch(0.97 0.025 230)',
    100: 'oklch(0.93 0.045 230)',
    200: 'oklch(0.87 0.075 230)',
    300: 'oklch(0.78 0.11 230)',
    400: 'oklch(0.68 0.14 230)',
    500: 'oklch(0.57 0.15 230)',
    600: 'oklch(0.47 0.13 230)',
    700: 'oklch(0.39 0.10 230)',
    800: 'oklch(0.31 0.08 230)',
    900: 'oklch(0.24 0.06 230)',
    950: 'oklch(0.18 0.04 230)',
  },
} as const;
