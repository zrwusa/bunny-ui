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

export interface NativeTheme {
  brand: BrandName;
  mode: ModeName;
  /** Legacy alias — older code uses `theme.name` meaning light/dark. */
  name: ModeName;
  colors: ThemeColors;
  fontFamilies: (typeof fontFamilies)[BrandName];
  radii: typeof radii;
  spacing: typeof spacing;
  fontSizes: typeof fontSizes;
  fontWeights: typeof fontWeights;
  lineHeights: typeof lineHeights;
  letterSpacing: typeof letterSpacing;
  elevation: typeof elevation;
  duration: typeof duration;
  durationMs: typeof durationMs;
  easing: typeof easing;
  zIndex: typeof zIndex;
  contracts: typeof componentContracts;
}

function buildCell(brand: BrandName, mode: ModeName): NativeTheme {
  return {
    brand,
    mode,
    name: mode,
    colors: themes[brand][mode].colors,
    fontFamilies: fontFamilies[brand],
    radii,
    spacing,
    fontSizes,
    fontWeights,
    lineHeights,
    letterSpacing,
    elevation,
    duration,
    durationMs,
    easing,
    zIndex,
    contracts: componentContracts,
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
