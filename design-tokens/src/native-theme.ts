/**
 * Runtime theme object consumed via `useTheme()` in @bunny-ui/ui-native.
 *
 * Primary styling is className (NativeWind). This object exists as an escape hatch
 * for scenarios where class styling cannot reach:
 *  - SVG fill / stroke props
 *  - iOS shadow color / shadowOpacity props
 *  - StatusBar barStyle / backgroundColor
 *  - Reanimated shared values / interpolation
 *  - LinearGradient color stops
 *  - third-party components that ignore className
 *
 * Brand×mode matrix: `nativeThemes[brand][mode]` returns the fully resolved
 * NativeTheme for that cell. Components that only need the current cell can
 * keep using `useTheme()` (which returns the active cell).
 */

import { brandRoleStrategies } from './raw/brand-role-strategies';
import { brandStyleProfiles } from './raw/brand-style-profiles';
import { elevation } from './raw/elevation';
import { duration, durationMs, easing } from './raw/motion';
import type { BrandName } from './raw/palettes';
import { brandNames } from './raw/palettes';
import { radii } from './raw/radii';
import { spacing } from './raw/spacing';
import { fontFamilies, fontSizes, fontWeights, letterSpacing, lineHeights } from './raw/typography';
import { zIndex } from './raw/z-index';
import { componentContracts } from './semantic';
import { type ModeName, type ThemeColors, modeNames, themes } from './themes';

type TokenMap<T extends Record<string, string>> = Readonly<Record<keyof T, string>>;

export interface NativeTheme {
  brand: BrandName;
  mode: ModeName;
  /** Legacy alias — older code uses `theme.name` meaning light/dark. */
  name: ModeName;
  colors: ThemeColors;
  fontFamilies: (typeof fontFamilies)[BrandName];
  radii: TokenMap<typeof radii>;
  spacing: TokenMap<typeof spacing>;
  fontSizes: TokenMap<typeof fontSizes>;
  fontWeights: typeof fontWeights;
  lineHeights: TokenMap<typeof lineHeights>;
  letterSpacing: typeof letterSpacing;
  elevation: typeof elevation;
  duration: typeof duration;
  durationMs: typeof durationMs;
  easing: typeof easing;
  zIndex: typeof zIndex;
  contracts: typeof componentContracts;
  roleStrategy: (typeof brandRoleStrategies)[BrandName];
}

function buildCell(brand: BrandName, mode: ModeName): NativeTheme {
  const profile = brandStyleProfiles[brand];
  return {
    brand,
    mode,
    name: mode,
    colors: themes[brand][mode].colors,
    fontFamilies: fontFamilies[brand],
    radii: { ...radii, ...(profile.radius ?? {}) },
    spacing: { ...spacing, ...(profile.spacing ?? {}) },
    fontSizes: { ...fontSizes, ...(profile.fontSizes ?? {}) },
    fontWeights,
    lineHeights: { ...lineHeights, ...(profile.lineHeights ?? {}) },
    letterSpacing,
    elevation,
    duration,
    durationMs,
    easing,
    zIndex,
    contracts: componentContracts,
    roleStrategy: brandRoleStrategies[brand],
  };
}

export const nativeThemes: Record<BrandName, Record<ModeName, NativeTheme>> = Object.fromEntries(
  brandNames.map((brand) => [
    brand,
    Object.fromEntries(modeNames.map((mode) => [mode, buildCell(brand, mode)])) as Record<
      ModeName,
      NativeTheme
    >,
  ])
) as Record<BrandName, Record<ModeName, NativeTheme>>;

/**
 * Flat (mode-only) lookup preserved for back-compat with existing ThemeProvider code
 * that keys by mode alone. Returns the `default` brand.
 */
export const nativeThemesByMode: Record<ModeName, NativeTheme> = {
  light: nativeThemes.default.light,
  dark: nativeThemes.default.dark,
};
