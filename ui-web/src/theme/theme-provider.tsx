'use client';
import {
  type BrandName,
  type Density,
  type ModeName,
  brandNames,
  densityValues,
  themes,
} from '@bunny-ui/design-tokens';
import {
  type CSSProperties,
  type ReactNode,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

/**
 * Web ThemeProvider — owns (brand, mode) state, syncs to <html> attributes.
 *
 * Parallel to @bunny-ui/ui-native's ThemeProvider with the same public API
 * but pure-DOM internals (no React Native dependency). CSS variable
 * resolution happens via the theme.css selectors:
 *
 *   :root                   → default light
 *   .dark                   → default dark
 *   [data-brand="calm"]     → calm light
 *   [data-brand="calm"].dark → calm dark
 *   … (vibrant)
 */

export interface ThemeContextValue {
  brand: BrandName;
  mode: ModeName;
  density: Density;
  setBrand: (brand: BrandName) => void;
  setMode: (mode: ModeName) => void;
  setDensity: (density: Density) => void;
  /** @deprecated Use `mode`. */
  themeName: ModeName;
  /** @deprecated Use `setMode`. */
  setTheme: (mode: ModeName) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export interface ThemeProviderProps {
  children: ReactNode;
  defaultBrand?: BrandName;
  defaultMode?: ModeName;
  defaultDensity?: Density;
  /** @deprecated Use `defaultMode`. */
  defaultTheme?: ModeName;
}

export function ThemeProvider({
  children,
  defaultBrand = 'default',
  defaultMode,
  defaultDensity = 'comfortable',
  defaultTheme,
}: ThemeProviderProps) {
  const [brand, setBrandState] = useState<BrandName>(defaultBrand);
  const [mode, setModeState] = useState<ModeName>(defaultMode ?? defaultTheme ?? 'light');
  const [density, setDensityState] = useState<Density>(defaultDensity);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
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

  const setBrand = useCallback((next: BrandName) => setBrandState(next), []);
  const setMode = useCallback((next: ModeName) => setModeState(next), []);
  const setDensity = useCallback((next: Density) => setDensityState(next), []);

  const value = useMemo<ThemeContextValue>(
    () => ({
      brand,
      mode,
      density,
      setBrand,
      setMode,
      setDensity,
      themeName: mode,
      setTheme: setMode,
    }),
    [brand, density, mode, setBrand, setDensity, setMode]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

/**
 * `<ThemeScope>` — scope a subtree to a different brand/mode.
 *
 * Emits a wrapping `<div>` with `data-brand` / `.dark` so CSS cascade resolves
 * scoped values without re-injecting `<style>` tags. The wrapper element keeps
 * the div's own color scheme + font-family in sync via inline style.
 */
export interface ThemeScopeProps {
  children: ReactNode;
  brand?: BrandName;
  mode?: ModeName;
  density?: Density;
  /** Extra className to merge onto the scope wrapper. */
  className?: string;
}

export function ThemeScope({ children, brand, mode, density, className }: ThemeScopeProps) {
  const parent = useTheme();
  const scopedBrand = brand ?? parent.brand;
  const scopedMode = mode ?? parent.mode;
  const scopedDensity = density ?? parent.density;

  // Child context only — DOM attributes on the wrapper div handle CSS cascade.
  const value = useMemo<ThemeContextValue>(
    () => ({
      ...parent,
      brand: scopedBrand,
      mode: scopedMode,
      density: scopedDensity,
      themeName: scopedMode,
    }),
    [parent, scopedBrand, scopedDensity, scopedMode]
  );

  // Keep colorScheme in sync so form controls, scrollbars, etc. adopt the mode.
  const wrapperStyle: CSSProperties = { colorScheme: scopedMode };
  const wrapperClass = [scopedMode === 'dark' ? 'dark' : '', className].filter(Boolean).join(' ');
  const brandAttr = scopedBrand === 'default' ? undefined : scopedBrand;
  const densityAttr = scopedDensity === 'comfortable' ? undefined : scopedDensity;

  return (
    <ThemeContext.Provider value={value}>
      <div
        className={wrapperClass || undefined}
        data-brand={brandAttr}
        data-density={densityAttr}
        style={wrapperStyle}
      >
        {children}
      </div>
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

export function useThemeName(): ModeName {
  return useTheme().mode;
}

export function useBrand(): BrandName {
  return useTheme().brand;
}

/** Reserved for async font loading — see ui-native counterpart. */
export function useThemeReady(): boolean {
  return true;
}

/**
 * Return the resolved color token map for a (brand, mode) cell without going
 * through React context. Handy for server rendering and utilities that need to
 * inline a color (e.g. OG image generation).
 */
export function getResolvedColors(brand: BrandName, mode: ModeName) {
  return themes[brand][mode].colors;
}

export { brandNames, densityValues };
export type { BrandName, Density, ModeName };
