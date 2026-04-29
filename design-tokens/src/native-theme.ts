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
import { type ColorRole, colorRoles, componentContracts } from './semantic';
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

const OKLCH_RE = /^oklch\(\s*([\d.]+)\s+([\d.]+)\s+([-\d.]+)\s*\)$/i;

function oklchToHex(css: string): string {
  const match = OKLCH_RE.exec(css.trim());
  if (!match) return css;

  const lValue = Number(match[1]);
  const cValue = Number(match[2]);
  const hValue = Number(match[3]);
  const hRadians = (hValue * Math.PI) / 180;
  const aValue = cValue * Math.cos(hRadians);
  const bValue = cValue * Math.sin(hRadians);

  const lPrime = lValue + 0.3963377774 * aValue + 0.2158037573 * bValue;
  const mPrime = lValue - 0.1055613458 * aValue - 0.0638541728 * bValue;
  const sPrime = lValue - 0.0894841775 * aValue - 1.291485548 * bValue;

  const l = lPrime ** 3;
  const m = mPrime ** 3;
  const s = sPrime ** 3;

  const linearRgb = {
    r: +4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    g: -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    b: -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  };

  const toSrgb = (value: number) => {
    const corrected = value <= 0.0031308 ? 12.92 * value : 1.055 * value ** (1 / 2.4) - 0.055;
    return Math.max(0, Math.min(255, Math.round(corrected * 255)));
  };
  const toHex = (value: number) => value.toString(16).padStart(2, '0');

  return `#${toHex(toSrgb(linearRgb.r))}${toHex(toSrgb(linearRgb.g))}${toHex(toSrgb(linearRgb.b))}`;
}

function toNativeColors(colors: ThemeColors): ThemeColors {
  return Object.fromEntries(
    colorRoles.map((role) => [role, oklchToHex(colors[role as ColorRole])])
  ) as ThemeColors;
}

function buildCell(brand: BrandName, mode: ModeName): NativeTheme {
  const profile = brandStyleProfiles[brand];
  return {
    brand,
    mode,
    name: mode,
    colors: toNativeColors(themes[brand][mode].colors),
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
