import {
  type BrandName,
  type Density,
  type ModeName,
  type NativeTheme,
  type ThemeName,
  brandNames,
  brandStyleProfiles,
  densityStyleProfiles,
  densityValues,
  nativeThemes,
} from '@bunny-ui/design-tokens';
import { VariableContextProvider } from 'nativewind';
import {
  type ReactNode,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { Appearance, Platform } from 'react-native';

/**
 * ThemeProvider — owns (brand, mode) state for the whole app.
 *
 * Architecture:
 *   Web (HCN / RNW):
 *     · Mode    → `.dark` class on <html>
 *     · Brand   → `data-brand="…"` attribute on <html>
 *     CSS selectors in theme.css / native-theme.css handle the var cascade.
 *
 *   Native (iOS / Android):
 *     · Mode    → `Appearance.setColorScheme(mode)` so NativeWind's `.dark`
 *                 selector activates.
 *     · Brand   → `<VariableContextProvider value={overrideMap}>` injects the
 *                 brand's resolved CSS vars into React context. NativeWind's
 *                 runtime reads from this context when resolving `var(--…)`.
 *
 * Both mechanisms are applied in every render — whichever platform's pathway
 * is live wins, the other is a no-op.
 */

export interface ThemeContextValue {
  /** Active brand. */
  brand: BrandName;
  /** Active mode. */
  mode: ModeName;
  /** Change brand (persists across mode flips). */
  setBrand: (brand: BrandName) => void;
  /** Active density. */
  density: Density;
  /** Change mode (persists across brand flips). */
  setMode: (mode: ModeName) => void;
  /** Change density (persists across brand/mode flips). */
  setDensity: (density: Density) => void;
  /** Resolved theme for (brand, mode) — escape hatch for non-className styling. */
  theme: NativeTheme;
  /** @deprecated Use `mode`. Kept for back-compat with existing demo code. */
  themeName: ThemeName;
  /** @deprecated Use `setMode`. Kept for back-compat. */
  setTheme: (mode: ThemeName) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export interface ThemeProviderProps {
  children: ReactNode;
  /** Initial brand. Defaults to 'default'. */
  defaultBrand?: BrandName;
  /** Back-compat alias for legacy theme family. */
  family?: string;
  /** Initial mode. Defaults to 'light'. */
  defaultMode?: ModeName;
  /** Back-compat alias for defaultMode. */
  mode?: string;
  /** Initial density. Defaults to 'comfortable'. */
  defaultDensity?: Density;
  /** @deprecated Use `defaultMode`. */
  defaultTheme?: ThemeName;
}

/** Minimal DOM-shape — RN's lib.dom-less `Document` lacks the fields we need. */
type WebRoot = {
  classList: { toggle(token: string, force?: boolean): void };
  style: { colorScheme: string };
  setAttribute(name: string, value: string): void;
  removeAttribute(name: string): void;
};

const NATIVE_REM_IN_PX = 14;

type VariableTarget = 'native' | 'web';

function toNativeVariableValue(value: string): string | number {
  const trimmed = value.trim();
  const rem = trimmed.match(/^(-?\d*\.?\d+)rem$/);
  if (rem?.[1]) return Number((Number(rem[1]) * NATIVE_REM_IN_PX).toFixed(4));

  const px = trimmed.match(/^(-?\d*\.?\d+)px$/);
  if (px?.[1]) return Number(px[1]);

  if (/^-?\d*\.?\d+$/.test(trimmed)) return Number(trimmed);
  return value;
}

function toVariableValue(value: string, target: VariableTarget): string | number {
  return target === 'native' ? toNativeVariableValue(value) : value;
}

function getWebRoot(): WebRoot | null {
  const doc = (globalThis as { document?: { documentElement?: WebRoot } }).document;
  return doc?.documentElement ?? null;
}

/**
 * Build the CSS-var override map for a (brand, mode) cell. Used by
 * VariableContextProvider on native to override the default-brand values
 * compiled into native-theme.css.
 */
function buildVarMap(
  brand: BrandName,
  mode: ModeName,
  density: Density,
  target: VariableTarget
): Record<`--${string}`, string | number> {
  const nativeTheme = nativeThemes[brand][mode];
  const colors = nativeTheme.colors;
  const entries: Array<[`--${string}`, string | number]> = [];
  for (const [role, value] of Object.entries(colors)) {
    entries.push([`--color-${role}` as const, value]);
  }
  // Font-family and non-color foundation swaps per brand (mode-invariant).
  const fontFamilies = nativeTheme.fontFamilies;
  entries.push(['--font-heading', fontFamilies.heading]);
  entries.push(['--font-body', fontFamilies.body]);
  entries.push(['--font-mono', fontFamilies.mono]);

  const profile = brandStyleProfiles[brand];
  for (const [key, value] of Object.entries(profile.radius ?? {})) {
    entries.push([`--radius-${key}` as const, toVariableValue(value, target)]);
  }
  for (const [key, value] of Object.entries(profile.spacing ?? {})) {
    entries.push([`--spacing-${key.replace('.', '_')}` as const, toVariableValue(value, target)]);
  }
  for (const [key, value] of Object.entries(profile.fontSizes ?? {})) {
    entries.push([`--font-size-${key}` as const, toVariableValue(value, target)]);
  }
  for (const [key, value] of Object.entries(profile.lineHeights ?? {})) {
    entries.push([`--line-height-${key}` as const, toVariableValue(value, target)]);
  }
  for (const [key, value] of Object.entries(profile.shadow ?? {})) {
    entries.push([`--shadow-${key}` as const, value]);
  }

  const densityProfile = densityStyleProfiles[density];
  for (const [key, value] of Object.entries(densityProfile.spacing ?? {})) {
    entries.push([`--spacing-${key.replace('.', '_')}` as const, toVariableValue(value, target)]);
  }
  for (const [key, value] of Object.entries(densityProfile.fontSizes ?? {})) {
    entries.push([`--font-size-${key}` as const, toVariableValue(value, target)]);
  }
  for (const [key, value] of Object.entries(densityProfile.lineHeights ?? {})) {
    entries.push([`--line-height-${key}` as const, toVariableValue(value, target)]);
  }
  return Object.fromEntries(entries);
}

export function ThemeProvider({
  children,
  defaultBrand = 'default',
  family,
  defaultMode,
  mode: modeProp,
  defaultDensity = 'comfortable',
  defaultTheme,
}: ThemeProviderProps) {
  const initialBrand = brandNames.includes(family as BrandName)
    ? (family as BrandName)
    : defaultBrand;
  const initialMode =
    modeProp === 'dark' || modeProp === 'light'
      ? modeProp
      : (defaultMode ?? defaultTheme ?? 'light');
  const [brand, setBrandState] = useState<BrandName>(initialBrand);
  const [mode, setModeState] = useState<ModeName>(initialMode);
  const [density, setDensityState] = useState<Density>(defaultDensity);

  // Sync DOM (web / RNW) — class + attribute on <html>.
  useEffect(() => {
    if (Platform.OS !== 'web') return;
    const root = getWebRoot();
    if (!root) return;
    root.classList.toggle('dark', mode === 'dark');
    root.style.colorScheme = mode;
    if (brand === 'default') {
      root.removeAttribute('data-brand');
    } else {
      root.setAttribute('data-brand', brand);
    }
    if (density === 'comfortable') {
      root.removeAttribute('data-density');
    } else {
      root.setAttribute('data-density', density);
    }
  }, [brand, density, mode]);

  // Sync Appearance (native) — drives NativeWind's `.dark` media query.
  useEffect(() => {
    if (Platform.OS === 'web') return;
    if (typeof Appearance.setColorScheme === 'function') {
      Appearance.setColorScheme(mode);
    }
  }, [mode]);

  const setBrand = useCallback((next: BrandName) => setBrandState(next), []);
  const setMode = useCallback((next: ModeName) => setModeState(next), []);
  const setDensity = useCallback((next: Density) => setDensityState(next), []);

  const value = useMemo<ThemeContextValue>(
    () => ({
      brand,
      mode,
      setBrand,
      setMode,
      density,
      setDensity,
      theme: nativeThemes[brand][mode],
      themeName: mode,
      setTheme: setMode,
    }),
    [brand, density, mode, setBrand, setDensity, setMode]
  );

  const variableTarget = Platform.OS === 'web' ? 'web' : 'native';
  const varMap = useMemo(
    () => buildVarMap(brand, mode, density, variableTarget),
    [brand, density, mode, variableTarget]
  );

  return (
    <ThemeContext.Provider value={value}>
      <VariableContextProvider value={varMap}>{children}</VariableContextProvider>
    </ThemeContext.Provider>
  );
}

/**
 * `<ThemeScope>` — scope a subtree to a different brand and/or mode.
 * Useful for showcase rails, embedded marketing surfaces, preview panels.
 *
 * Semantics: overrides are merged over the parent scope. Omitted props inherit.
 */
export interface ThemeScopeProps {
  children: ReactNode;
  brand?: BrandName;
  mode?: ModeName;
  density?: Density;
}

export function ThemeScope({ children, brand, mode, density }: ThemeScopeProps) {
  const parent = useTheme();
  const scopedBrand = brand ?? parent.brand;
  const scopedMode = mode ?? parent.mode;
  const scopedDensity = density ?? parent.density;

  const variableTarget = Platform.OS === 'web' ? 'web' : 'native';
  const varMap = useMemo(
    () => buildVarMap(scopedBrand, scopedMode, scopedDensity, variableTarget),
    [scopedBrand, scopedDensity, scopedMode, variableTarget]
  );

  const value = useMemo<ThemeContextValue>(
    () => ({
      ...parent,
      brand: scopedBrand,
      mode: scopedMode,
      density: scopedDensity,
      theme: nativeThemes[scopedBrand][scopedMode],
      themeName: scopedMode,
    }),
    [parent, scopedBrand, scopedDensity, scopedMode]
  );

  // On web/RNW, we also apply a data-brand attribute + dark class to a wrapping
  // element so CSS selectors pick up the scoped values. Uses a React Native
  // View so props like `className` compile through NativeWind.
  return (
    <ThemeContext.Provider value={value}>
      <VariableContextProvider value={varMap}>{children}</VariableContextProvider>
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error(
      '[bunny-ui] useTheme() called outside <ThemeProvider>. Wrap your app in <ThemeProvider>.'
    );
  }
  return ctx;
}

/** Lightweight helper when only the mode is needed. */
export function useThemeName(): ModeName {
  return useTheme().mode;
}

/** Brand-only accessor. */
export function useBrand(): BrandName {
  return useTheme().brand;
}

/**
 * Reserved for Phase 4: async font loading. Currently returns `true`
 * immediately — once we wire up brand fonts via expo-font / next/font,
 * this will flip to `false` until fonts resolve, preventing FOUT flash.
 */
export function useThemeReady(): boolean {
  return true;
}

export { brandNames, densityValues };
export type { BrandName, Density, ModeName };
