/**
 * `themes/` barrel. Two consumers:
 *
 *   1. Public API (`'@bunny-ui/design-tokens'` re-exports this file).
 *   2. Internal modules. Anything inside `themes/` that needs the resolved
 *      cells must import from `./resolved` directly — going through this
 *      barrel re-exports `theme-definition`, which would create a circular
 *      module load.
 *
 * Resolved color cells (`themes`, `lightTheme`, `darkTheme`) live in
 * `./resolved.ts`. Theme contracts (`ThemeDefinition`, `themeDefinitions`)
 * live in `./theme-definition.ts`.
 */

export { brandNames } from '../raw/palettes';
export type { BrandName } from '../raw/palettes';

export { densityValues, modeNames } from './dimensions';
export type { Density, ModeName } from './dimensions';

/**
 * Legacy alias — external callers still use `ThemeName` to mean light/dark mode.
 * Internally prefer `ModeName`.
 */
export type { ModeName as ThemeName } from './dimensions';

export { themes, lightTheme, darkTheme, type ThemeColors } from './resolved';

export {
  themeDefinitions,
  type ThemeDefinition,
  type ThemeMeta,
  type Foundations,
  type ColorFoundation,
  type NonColorFoundations,
  type Semantics,
  type Recipes,
} from './theme-definition';
