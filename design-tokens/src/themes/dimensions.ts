/**
 * Theme dimensions — Layer 3 of the contract stack.
 *
 * Per `docs/architecture/ui-system-architecture/design-tokens-and-theme-architecture.md` §3.3,
 * approved theme dimensions are:
 *
 *   - `brand`     required
 *   - `mode`      required
 *   - `density`   optional
 *   - `contrast`  optional
 *   - `platform`  only when unavoidable (intentionally not exposed yet)
 *
 * `density` and `contrast` are **declared** here so the type surface is stable
 * and the runtime can plumb them through without a breaking change later, but
 * they are **not currently consumed** by any component recipe. When the first
 * recipe needs them, it will be a one-side change in that recipe's class map
 * (e.g. `button.height.md.compact = 'h-9'`) — the dimension type already
 * permits the value, so there's no architecture rev required.
 *
 * `platform` is intentionally absent. The architecture leaves it as a
 * last-resort dimension and we have no current case for it. Adding it later
 * is non-breaking (it's optional).
 */

import type { brandNames } from '../raw/palettes';

export const modeNames = ['light', 'dark'] as const;
export type Mode = (typeof modeNames)[number];

/**
 * `ModeName` — legacy alias for `Mode`. Retained because external callers
 * still import the name. Prefer `Mode` in new code.
 */
export type ModeName = Mode;

export type Brand = (typeof brandNames)[number];

export const densityValues = ['comfortable', 'compact'] as const;
export type Density = (typeof densityValues)[number];

export const contrastValues = ['standard', 'high'] as const;
export type Contrast = (typeof contrastValues)[number];

/**
 * The full coordinate space a runtime theme provider may resolve. `brand` and
 * `mode` are required because every component-semantic token depends on them.
 * `density` and `contrast` are optional and defaulted by recipe consumers.
 */
export interface ThemeDimensions {
  readonly brand: Brand;
  readonly mode: Mode;
  readonly density?: Density;
  readonly contrast?: Contrast;
}

export const defaultDimensions: Required<ThemeDimensions> = Object.freeze({
  brand: 'default' as const,
  mode: 'light' as const,
  density: 'comfortable' as const,
  contrast: 'standard' as const,
});
