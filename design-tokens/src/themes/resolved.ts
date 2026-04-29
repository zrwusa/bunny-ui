/**
 * Resolved color cells — the (brand × mode) → ColorRole → oklch-string table
 * computed eagerly at module load.
 *
 * This is split from `./index.ts` (which is the public barrel) so that
 * `./theme-definition.ts` can import the resolved cells *without* going
 * through the barrel. Importing through the barrel creates a circular module
 * load:  theme-definition → index → theme-definition (re-exports), which
 * crashes at runtime with "Cannot access 'themes' before initialization"
 * because const TDZ semantics fire on partially-initialised modules.
 *
 * Code outside this folder should keep importing from `'@bunny-ui/design-tokens'`
 * — the public API is unchanged.
 */

import { brandRoleStrategies } from '../raw/brand-role-strategies';
import {
  type BrandName,
  type BrandPalette,
  brandNames,
  brandPalettes,
  dangerPalette,
  intentPalettes,
} from '../raw/palettes';
import { type ColorRole, colorRoles } from '../semantic';
import { type ModeName, modeNames } from './dimensions';

export type ThemeColors = Record<ColorRole, string>;

/**
 * Light-mode palette-index table. Every semantic role resolves to a
 * `(scale, step)` pair where scale ∈ { neutral, brand, danger }.
 *
 * The mapping here is shared across all brands. To override, re-resolve
 * from a different table (not planned for Phase 1).
 */
type PaletteRef =
  | { scale: 'neutral'; step: keyof BrandPalette['neutral'] }
  | { scale: 'brand'; step: keyof BrandPalette['brand'] }
  | { scale: 'danger'; step: keyof typeof dangerPalette }
  | { scale: 'success'; step: keyof typeof intentPalettes.success }
  | { scale: 'warning'; step: keyof typeof intentPalettes.warning }
  | { scale: 'concern'; step: keyof typeof intentPalettes.concern }
  | { scale: 'info'; step: keyof typeof intentPalettes.info };

const lightTable: Record<ColorRole, PaletteRef> = {
  // Surfaces
  background: { scale: 'neutral', step: 0 },
  foreground: { scale: 'neutral', step: 800 },
  card: { scale: 'neutral', step: 0 },
  'card-foreground': { scale: 'neutral', step: 800 },
  popover: { scale: 'neutral', step: 0 },
  'popover-foreground': { scale: 'neutral', step: 800 },

  // Primary (brand-hued). Concrete steps are owned by brandRoleStrategies.
  primary: { scale: 'brand', step: 600 },
  'primary-foreground': { scale: 'neutral', step: 0 },
  'primary-accent': { scale: 'brand', step: 600 },
  'brand-chrome-foreground': { scale: 'neutral', step: 0 },
  'primary-hover': { scale: 'brand', step: 700 },
  'primary-active': { scale: 'brand', step: 800 },
  'primary-disabled': { scale: 'brand', step: 300 },

  // Secondary (neutral)
  secondary: { scale: 'neutral', step: 100 },
  'secondary-foreground': { scale: 'neutral', step: 800 },
  'secondary-hover': { scale: 'neutral', step: 200 },
  'secondary-active': { scale: 'neutral', step: 300 },
  'secondary-disabled': { scale: 'neutral', step: 50 },

  // Muted (subtler than secondary)
  muted: { scale: 'neutral', step: 100 },
  'muted-foreground': { scale: 'neutral', step: 500 },

  // Accent (neutral hover surface — NOT the brand hue)
  accent: { scale: 'neutral', step: 100 },
  'accent-foreground': { scale: 'neutral', step: 800 },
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

  // Product/UI intents and health-domain chart roles.
  success: { scale: 'success', step: 600 },
  'success-foreground': { scale: 'neutral', step: 0 },
  'success-subtle': { scale: 'success', step: 100 },
  'success-subtle-foreground': { scale: 'success', step: 800 },
  warning: { scale: 'warning', step: 700 },
  'warning-foreground': { scale: 'neutral', step: 0 },
  'warning-subtle': { scale: 'warning', step: 100 },
  'warning-subtle-foreground': { scale: 'warning', step: 800 },
  concern: { scale: 'concern', step: 600 },
  'concern-foreground': { scale: 'neutral', step: 0 },
  'concern-subtle': { scale: 'concern', step: 100 },
  'concern-subtle-foreground': { scale: 'concern', step: 800 },
  info: { scale: 'info', step: 600 },
  'info-foreground': { scale: 'neutral', step: 0 },
  'info-subtle': { scale: 'info', step: 100 },
  'info-subtle-foreground': { scale: 'info', step: 800 },
  'chart-good': { scale: 'success', step: 500 },
  'chart-caution': { scale: 'warning', step: 500 },
  'chart-risk': { scale: 'concern', step: 500 },
  'chart-neutral': { scale: 'neutral', step: 400 },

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

  // Primary — concrete steps are owned by brandRoleStrategies.
  primary: { scale: 'brand', step: 400 },
  'primary-foreground': { scale: 'neutral', step: 950 },
  'primary-accent': { scale: 'brand', step: 400 },
  'brand-chrome-foreground': { scale: 'neutral', step: 950 },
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

  // Product/UI intents and health-domain chart roles.
  success: { scale: 'success', step: 400 },
  'success-foreground': { scale: 'neutral', step: 950 },
  'success-subtle': { scale: 'success', step: 900 },
  'success-subtle-foreground': { scale: 'success', step: 100 },
  warning: { scale: 'warning', step: 400 },
  'warning-foreground': { scale: 'neutral', step: 950 },
  'warning-subtle': { scale: 'warning', step: 900 },
  'warning-subtle-foreground': { scale: 'warning', step: 100 },
  concern: { scale: 'concern', step: 400 },
  'concern-foreground': { scale: 'neutral', step: 950 },
  'concern-subtle': { scale: 'concern', step: 900 },
  'concern-subtle-foreground': { scale: 'concern', step: 100 },
  info: { scale: 'info', step: 400 },
  'info-foreground': { scale: 'neutral', step: 950 },
  'info-subtle': { scale: 'info', step: 900 },
  'info-subtle-foreground': { scale: 'info', step: 100 },
  'chart-good': { scale: 'success', step: 400 },
  'chart-caution': { scale: 'warning', step: 400 },
  'chart-risk': { scale: 'concern', step: 400 },
  'chart-neutral': { scale: 'neutral', step: 500 },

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

const brandOverrides: Partial<Record<BrandName, BrandOverride>> = {};

function resolveRef(ref: PaletteRef, palette: BrandPalette): string {
  switch (ref.scale) {
    case 'neutral':
      return palette.neutral[ref.step];
    case 'brand':
      return palette.brand[ref.step];
    case 'danger':
      return dangerPalette[ref.step];
    case 'success':
      return intentPalettes.success[ref.step];
    case 'warning':
      return intentPalettes.warning[ref.step];
    case 'concern':
      return intentPalettes.concern[ref.step];
    case 'info':
      return intentPalettes.info[ref.step];
  }
}

function primaryStrategyRefs(
  brand: BrandName,
  mode: ModeName
): Partial<Record<ColorRole, PaletteRef>> {
  const strategy = brandRoleStrategies[brand][mode].primary;
  return {
    primary: { scale: 'brand', step: strategy.surfaceStep },
    'primary-foreground': { scale: 'neutral', step: strategy.foregroundStep },
    'primary-accent': { scale: 'brand', step: strategy.accentStep },
    'brand-chrome-foreground': { scale: 'neutral', step: strategy.chromeForegroundStep },
    'primary-hover': { scale: 'brand', step: strategy.hoverStep },
    'primary-active': { scale: 'brand', step: strategy.activeStep },
    'primary-disabled': { scale: 'brand', step: strategy.disabledStep },
  };
}

function resolveCell(brand: BrandName, mode: ModeName): ThemeColors {
  const palette = brandPalettes[brand];
  const table = tableByMode[mode];
  const overrides = brandOverrides[brand]?.[mode] ?? {};
  const primaryRefs = primaryStrategyRefs(brand, mode);
  const out = {} as ThemeColors;
  for (const role of colorRoles) {
    const ref = overrides[role] ?? primaryRefs[role] ?? table[role];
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
