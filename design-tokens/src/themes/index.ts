/**
 * Brand × Mode theme matrix. This is the single source of truth for which
 * palette step fills which semantic role in each (brand, mode) cell.
 *
 * Structure:
 *   themes[brand][mode] = { colors: Record<ColorRole, oklch-string> }
 *
 * The resolver below is table-driven: the same shape of palette indices
 * (primary uses accent[600] in light, accent[400] in dark, etc.) is applied
 * to each brand's palette. This keeps the 6 cells consistent — no brand can
 * drift into a different visual language without changing the shared table.
 */

import {
  type BrandName,
  type BrandPalette,
  brandNames,
  brandPalettes,
  dangerPalette,
} from '../raw/palettes';
import { type ColorRole, colorRoles } from '../semantic';

export const modeNames = ['light', 'dark'] as const;
export type ModeName = (typeof modeNames)[number];

/**
 * Legacy alias — external callers still use `ThemeName` to mean light/dark mode.
 * Internally prefer `ModeName`.
 */
export type ThemeName = ModeName;

export type ThemeColors = Record<ColorRole, string>;

/**
 * Light-mode palette-index table. Every semantic role resolves to a
 * `(scale, step)` pair where scale ∈ { neutral, brand, danger }.
 *
 * The mapping here is shared across all 3 brands. To override, re-resolve
 * from a different table (not planned for Phase 1).
 */
type PaletteRef =
  | { scale: 'neutral'; step: keyof BrandPalette['neutral'] }
  | { scale: 'brand'; step: keyof BrandPalette['brand'] }
  | { scale: 'danger'; step: keyof typeof dangerPalette };

const lightTable: Record<ColorRole, PaletteRef> = {
  // Surfaces
  background: { scale: 'neutral', step: 0 },
  foreground: { scale: 'neutral', step: 950 },
  card: { scale: 'neutral', step: 0 },
  'card-foreground': { scale: 'neutral', step: 950 },
  popover: { scale: 'neutral', step: 0 },
  'popover-foreground': { scale: 'neutral', step: 950 },

  // Primary (brand-hued)
  primary: { scale: 'brand', step: 600 },
  'primary-foreground': { scale: 'neutral', step: 0 },
  'primary-hover': { scale: 'brand', step: 700 },
  'primary-active': { scale: 'brand', step: 800 },
  'primary-disabled': { scale: 'brand', step: 300 },

  // Secondary (neutral)
  secondary: { scale: 'neutral', step: 100 },
  'secondary-foreground': { scale: 'neutral', step: 900 },
  'secondary-hover': { scale: 'neutral', step: 200 },
  'secondary-active': { scale: 'neutral', step: 300 },
  'secondary-disabled': { scale: 'neutral', step: 50 },

  // Muted (subtler than secondary)
  muted: { scale: 'neutral', step: 100 },
  'muted-foreground': { scale: 'neutral', step: 500 },

  // Accent (neutral hover surface — NOT the brand hue)
  accent: { scale: 'neutral', step: 100 },
  'accent-foreground': { scale: 'neutral', step: 900 },
  'accent-hover': { scale: 'neutral', step: 200 },
  'accent-active': { scale: 'neutral', step: 300 },
  'accent-disabled': { scale: 'neutral', step: 50 },

  // Destructive — danger[600] (L=0.58) over white passes AA normal (~4.8:1).
  // danger[500] (L=0.64) is borderline (~4.2:1) so we use a darker step as base.
  destructive: { scale: 'danger', step: 600 },
  'destructive-foreground': { scale: 'neutral', step: 0 },
  'destructive-hover': { scale: 'danger', step: 700 },
  'destructive-active': { scale: 'danger', step: 800 },
  'destructive-disabled': { scale: 'danger', step: 200 },

  // Borders + focus
  border: { scale: 'neutral', step: 200 },
  input: { scale: 'neutral', step: 200 },
  ring: { scale: 'brand', step: 500 },
};

const darkTable: Record<ColorRole, PaletteRef> = {
  // Surfaces — invert neutral ends
  background: { scale: 'neutral', step: 950 },
  foreground: { scale: 'neutral', step: 50 },
  card: { scale: 'neutral', step: 900 },
  'card-foreground': { scale: 'neutral', step: 50 },
  popover: { scale: 'neutral', step: 900 },
  'popover-foreground': { scale: 'neutral', step: 50 },

  // Primary — lighter step in dark mode (more legible on dark bg)
  primary: { scale: 'brand', step: 400 },
  'primary-foreground': { scale: 'neutral', step: 950 },
  'primary-hover': { scale: 'brand', step: 300 },
  'primary-active': { scale: 'brand', step: 200 },
  'primary-disabled': { scale: 'brand', step: 800 },

  // Secondary — darker neutral surface
  secondary: { scale: 'neutral', step: 800 },
  'secondary-foreground': { scale: 'neutral', step: 50 },
  'secondary-hover': { scale: 'neutral', step: 700 },
  'secondary-active': { scale: 'neutral', step: 600 },
  'secondary-disabled': { scale: 'neutral', step: 900 },

  // Muted
  muted: { scale: 'neutral', step: 800 },
  'muted-foreground': { scale: 'neutral', step: 400 },

  // Accent
  accent: { scale: 'neutral', step: 800 },
  'accent-foreground': { scale: 'neutral', step: 50 },
  'accent-hover': { scale: 'neutral', step: 700 },
  'accent-active': { scale: 'neutral', step: 600 },
  'accent-disabled': { scale: 'neutral', step: 900 },

  // Destructive — same darker red across modes (AA normal vs neutral[0]).
  // Going lighter in dark mode would drop contrast with the white label below AA.
  destructive: { scale: 'danger', step: 600 },
  'destructive-foreground': { scale: 'neutral', step: 0 },
  'destructive-hover': { scale: 'danger', step: 500 },
  'destructive-active': { scale: 'danger', step: 400 },
  'destructive-disabled': { scale: 'danger', step: 800 },

  // Borders + focus
  border: { scale: 'neutral', step: 800 },
  input: { scale: 'neutral', step: 800 },
  ring: { scale: 'brand', step: 400 },
};

const tableByMode: Record<ModeName, Record<ColorRole, PaletteRef>> = {
  light: lightTable,
  dark: darkTable,
};

/**
 * Per-brand overrides layered on top of the mode tables.
 *
 * Calm and vibrant have light primary colors (L ≥ 0.55) — white text on top
 * doesn't reach WCAG AA 4.5:1, so we use dark text instead. Default's purple
 * is saturated enough at L=0.56 to meet AA with white text, so no override.
 */
type BrandOverride = Partial<Record<ModeName, Partial<Record<ColorRole, PaletteRef>>>>;

const brandOverrides: Partial<Record<BrandName, BrandOverride>> = {
  calm: {
    // Teal primary at L=0.55 has the narrowest margin of all cells. neutral[950]
    // (0.15 L w/ tint) hit 4.45:1 — just under AA. Pure black (neutral[1000])
    // clears it (~5:1).
    light: {
      'primary-foreground': { scale: 'neutral', step: 1000 },
    },
  },
  vibrant: {
    // Orange primary at L=0.68 / white fg = 3.14:1 (fails). Dark fg = 8+:1 (passes).
    light: {
      'primary-foreground': { scale: 'neutral', step: 950 },
    },
  },
};

function resolveRef(ref: PaletteRef, palette: BrandPalette): string {
  switch (ref.scale) {
    case 'neutral':
      return palette.neutral[ref.step];
    case 'brand':
      return palette.brand[ref.step];
    case 'danger':
      return dangerPalette[ref.step];
  }
}

function resolveCell(brand: BrandName, mode: ModeName): ThemeColors {
  const palette = brandPalettes[brand];
  const table = tableByMode[mode];
  const overrides = brandOverrides[brand]?.[mode] ?? {};
  const out = {} as ThemeColors;
  for (const role of colorRoles) {
    const ref = overrides[role] ?? table[role];
    out[role] = resolveRef(ref, palette);
  }
  return out;
}

/**
 * Resolved theme cells — `themes[brand][mode].colors`. Computed eagerly at
 * module load. Every (brand × mode) cell guarantees every `ColorRole` has a
 * string value (Phase 5 contract test re-verifies at runtime).
 */
export const themes: Record<
  BrandName,
  Record<ModeName, { colors: ThemeColors }>
> = Object.fromEntries(
  brandNames.map((brand) => [
    brand,
    Object.fromEntries(
      modeNames.map((mode) => [mode, { colors: resolveCell(brand, mode) }])
    ) as Record<ModeName, { colors: ThemeColors }>,
  ])
) as Record<BrandName, Record<ModeName, { colors: ThemeColors }>>;

/** Back-compat legacy exports — ui-native currently imports `lightTheme`/`darkTheme`. */
export const lightTheme: ThemeColors = themes.default.light.colors;
export const darkTheme: ThemeColors = themes.default.dark.colors;

export { brandNames };
export type { BrandName };
