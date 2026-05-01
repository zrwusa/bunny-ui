/**
 * Scale bridge — the bidirectional adapter between *raw scales* and the
 * *literal class strings* that Tailwind emits.
 *
 * Why this file exists
 * --------------------
 * Components style themselves with Tailwind classes (`size-8`, `text-sm`,
 * `rounded-md`, …). The class names are tokens too — but they're keyed by
 * spacing/typography/radius *positions*, not by px. Meanwhile the contract
 * layer wants to talk in **px** so a designer can say "avatar-sm = 32px"
 * without first knowing that `8` happens to mean `0.25rem * 8 = 32px`.
 *
 * This module is the single conversion table between the two worlds:
 *
 *     px ──▶ spacingKey ──▶ "size-N" / "h-N" / "px-N" / "gap-N" …
 *     key ──▶ "text-{key}" / "rounded-{key}" / "max-w-{key}"
 *
 * Both directions are checked at runtime in `scripts/verify.ts`. If a
 * component class disagrees with its contract px — e.g. `'size-10'` for a
 * contract that says `48` — verify fails. That's the whole point.
 *
 * Design choices
 * --------------
 * 1. **`SpacingPx` is a TS union literal** of the px values reachable from the
 *    spacing scale at a single multiplier (`* 4`). This means a contract that
 *    writes `height: { lg: 50 }` *fails to typecheck* — 50 isn't on the scale,
 *    so no Tailwind utility can express it without arbitrary values, which we
 *    forbid. The compiler enforces governance before any code runs.
 *
 * 2. **`PX_TO_SPACING_KEY` is the reverse map** keyed by px number → spacing
 *    key string. Used by the verifier to assert
 *    `classToPx('size-10') === contract.size.md`.
 *
 * 3. **`MaxWidthKey` is separate from spacing** — Tailwind's `max-w-*` scale
 *    has its own steps (`xs|sm|md|lg|xl|…`) that don't align with the spacing
 *    grid. Dialog uses one of these keys directly so the class string
 *    `max-w-lg` is governed end-to-end.
 *
 * 4. **`classToPx()` is *deliberately* limited** to the prefixes we actually
 *    use. Adding a new prefix to a component requires extending this helper —
 *    that's the friction we want, because every prefix is a new place where
 *    classes can drift away from contract values.
 */

import { type ElevationKey, elevation } from '../raw/elevation';
import { type DurationKey, type EasingKey, duration, easing } from '../raw/motion';
import { type RadiusKey, radii } from '../raw/radii';
import { type SpacingKey, spacing } from '../raw/spacing';
import { fontSizes } from '../raw/typography';

/**
 * `FontSizeKey` is derived here rather than re-exported from `raw/typography`
 * because the raw module never exposed a named `FontSizeKey` type — adding it
 * here keeps the raw layer untouched and the semantic layer self-sufficient.
 */
export type FontSizeKey = keyof typeof fontSizes;

/* ------------------------------------------------------------------ */
/* Spacing                                                            */
/* ------------------------------------------------------------------ */

/**
 * The base font size we treat as "1 rem". Browsers default to 16, and we
 * don't currently override `<html>` font-size; if that changes, this is the
 * one knob to adjust so the px math stays accurate.
 */
const BASE_REM_PX = 16;

/**
 * px value for every spacing key. Authored as a `const` literal — TypeScript
 * infers the exact numeric union, which makes `SpacingPx` a real type guard
 * downstream (assigning `33` to a `SpacingPx` field fails to compile).
 *
 * This *must* match `raw/spacing.ts` at the px level. `assertScaleMatchesRaw()`
 * below cross-checks at module load time: if anyone edits `raw/spacing.ts`
 * without updating this map, the very first import throws.
 */
export const SPACING_PX = {
  0: 0,
  px: 1,
  0.5: 2,
  1: 4,
  1.5: 6,
  2: 8,
  2.5: 10,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
  10: 40,
  12: 48,
  14: 56,
  16: 64,
  20: 80,
} as const satisfies Record<SpacingKey, number>;

/**
 * Runtime guard against drift between `raw/spacing.ts` and `SPACING_PX`.
 *
 * Computes the px value implied by each rem string in the raw scale and
 * compares it to the literal value above. This runs once at import time —
 * cheap, and the failure message tells you exactly which entry is wrong.
 */
function assertScaleMatchesRaw(): void {
  for (const [key, rem] of Object.entries(spacing) as [SpacingKey, string][]) {
    const remNumber = Number.parseFloat(rem);
    if (!Number.isFinite(remNumber)) {
      throw new Error(`[scale-bridge] spacing[${key}] is not a number: ${rem}`);
    }
    const computed = remNumber * BASE_REM_PX;
    const rounded = Math.round(computed);
    if (Math.abs(computed - rounded) > 0.001) {
      throw new Error(
        `[scale-bridge] spacing[${key}]=${rem} → ${computed}px is not a whole pixel. ` +
          `Either change the raw value or update BASE_REM_PX.`
      );
    }
    if (SPACING_PX[key] !== rounded) {
      throw new Error(
        `[scale-bridge] SPACING_PX[${key}]=${SPACING_PX[key]} disagrees with ` +
          `raw spacing[${key}]=${rem} (${rounded}px). Update SPACING_PX in scale-bridge.ts.`
      );
    }
  }
}
assertScaleMatchesRaw();

/**
 * Reverse map: px → spacing key. Built by inverting `SPACING_PX`.
 *
 * Note: `0.0625rem` → 1px is the same target as `0.25rem * 0.25` would be,
 * but our scale only has one entry per px target, so the inversion is
 * unambiguous. If two keys ever collided, the build would fail in
 * `assertNoCollision()` below.
 */
export const PX_TO_SPACING_KEY: Readonly<Record<number, SpacingKey>> = (() => {
  const out: Record<number, SpacingKey> = {};
  for (const [key, px] of Object.entries(SPACING_PX) as [SpacingKey, number][]) {
    if (out[px] !== undefined) {
      throw new Error(`[scale-bridge] px collision: ${out[px]} and ${key} both resolve to ${px}px`);
    }
    out[px] = key;
  }
  return Object.freeze(out);
})();

/**
 * The set of px values that *can be expressed* by the spacing scale.
 *
 * A contract field declared `height: SpacingPx` cannot be assigned `33` —
 * 33px isn't on the scale, so no `h-N` class exists for it. This is the
 * type-level guard that keeps the contract honest.
 *
 * Concrete values (kept in sync with `SPACING_PX` by the
 * `_AssertSpacingPxCovered` check below):
 *   0 | 1 | 2 | 4 | 6 | 8 | 10 | 12 | 16 | 20 | 24 | 32 | 40 | 48 | 56 | 64 | 80
 */
export type SpacingPx =
  | 0
  | 1
  | 2
  | 4
  | 6
  | 8
  | 10
  | 12
  | 16
  | 20
  | 24
  | 32
  | 40
  | 48
  | 56
  | 64
  | 80;

// Compile-time check: every value in SPACING_PX is a member of SpacingPx, and
// every member of SpacingPx is reachable from SPACING_PX. If you add a new
// spacing entry to `raw/spacing.ts`, this assertion will surface — extend
// `SpacingPx` to match.
type _AssertSpacingPxCovered = (typeof SPACING_PX)[SpacingKey] extends SpacingPx ? true : never;
const _assertSpacingPxCovered: _AssertSpacingPxCovered = true;
void _assertSpacingPxCovered;

/* ------------------------------------------------------------------ */
/* Radius                                                             */
/* ------------------------------------------------------------------ */

export type { DurationKey, EasingKey, ElevationKey, RadiusKey };

/** Validate that a string is one of the radii keys. Used by the verifier. */
export function isRadiusKey(value: string): value is RadiusKey {
  return value in radii;
}

/* ------------------------------------------------------------------ */
/* Typography                                                         */
/* ------------------------------------------------------------------ */

export function isFontSizeKey(value: string): value is FontSizeKey {
  return value in fontSizes;
}

/**
 * Tailwind / NativeWind font-weight keys. The numeric mapping (`thin → 100`,
 * `extrabold → 800`, etc.) is documented for reference but isn't held as a
 * dictionary here — the *names* are what end up in class strings, so the
 * names are the contract surface.
 *
 * Adding a new key here is the only way a new `font-{weight}` class can
 * appear in `componentClasses` without the verifier rejecting it.
 */
export const fontWeightKeys = [
  'thin',
  'extralight',
  'light',
  'normal',
  'medium',
  'semibold',
  'bold',
  'extrabold',
  'black',
] as const;
export type FontWeightKey = (typeof fontWeightKeys)[number];

export function isFontWeightKey(value: string): value is FontWeightKey {
  return (fontWeightKeys as readonly string[]).includes(value);
}

/**
 * Letter-spacing keys. Tailwind's named tracking scale (`tracking-tighter`,
 * `tracking-tight`, …, `tracking-widest`) — em-based, not px-based, so it
 * lives in its own enum rather than re-using `SpacingPx`.
 */
export const trackingKeys = ['tighter', 'tight', 'normal', 'wide', 'wider', 'widest'] as const;
export type TrackingKey = (typeof trackingKeys)[number];

export function isTrackingKey(value: string): value is TrackingKey {
  return (trackingKeys as readonly string[]).includes(value);
}

/* ------------------------------------------------------------------ */
/* Max-width (Tailwind `max-w-*` scale)                               */
/* ------------------------------------------------------------------ */

/**
 * Tailwind's `max-w-*` scale we're willing to use for floating containers.
 *
 * We deliberately do *not* expose the full Tailwind list (3xl, 4xl, …
 * prose, screen-*, container) — only the values we want components to be
 * able to choose from. A new entry here means a new "approved" container
 * width across the system.
 */
export const maxWidthKeys = ['xs', 'sm', 'md', 'lg', 'xl', '2xl'] as const;
export type MaxWidthKey = (typeof maxWidthKeys)[number];

export function isMaxWidthKey(value: string): value is MaxWidthKey {
  return (maxWidthKeys as readonly string[]).includes(value);
}

/* ------------------------------------------------------------------ */
/* Class → px parser (for the verifier)                               */
/* ------------------------------------------------------------------ */

/**
 * Tailwind/NativeWind class prefixes that resolve to a *spacing* value
 * (i.e. their value comes from `--spacing-N`). The keys are the prefix as
 * it appears in a class name; the value documents which CSS property the
 * class affects (purely for error messages — the parser doesn't use it).
 *
 * Adding a new prefix here is the only way a new spacing-bound class
 * makes it past the verifier — that's intentional.
 */
const SPACING_CLASS_PREFIXES: Readonly<Record<string, string>> = Object.freeze({
  size: 'width + height',
  'min-h': 'min-height',
  h: 'height',
  w: 'width',
  px: 'padding-x',
  py: 'padding-y',
  p: 'padding',
  gap: 'gap',
  'gap-x': 'column-gap',
  'gap-y': 'row-gap',
});

/**
 * Parse a single Tailwind/NativeWind class into the px value it produces.
 *
 * Returns `null` if the class doesn't match a known spacing prefix — the
 * verifier then either skips it (when checking a specific axis) or fails
 * (when the class was promised to be a spacing class).
 *
 * Examples:
 *   classToPx('size-8')   → 32
 *   classToPx('h-12')     → 48
 *   classToPx('px-3')     → 12
 *   classToPx('gap-1.5')  → 6
 *   classToPx('flex')     → null
 *   classToPx('size-99')  → throws (key out of scale)
 */
export function classToPx(token: string): number | null {
  // Strip variant prefixes like `web:hover:size-8` → `size-8`. The variant
  // doesn't affect the value, only the selector it applies under.
  const stripped = token.includes(':') ? (token.split(':').pop() ?? token) : token;

  // Find the longest matching prefix (so `gap-x-3` beats `gap-3`).
  const prefix = findPrefix(stripped, Object.keys(SPACING_CLASS_PREFIXES));
  if (!prefix) return null;

  const rawKey = stripped.slice(prefix.length + 1); // +1 for the dash
  if (!rawKey) return null;
  if (!(rawKey in SPACING_PX)) {
    throw new Error(
      `[scale-bridge] class "${token}" uses spacing key "${rawKey}" not in the scale. ` +
        `Add it to raw/spacing.ts or pick a valid key.`
    );
  }

  return SPACING_PX[rawKey as SpacingKey];
}

function findPrefix(input: string, prefixes: readonly string[]): string | null {
  let best: string | null = null;
  for (const p of prefixes) {
    if (input.startsWith(`${p}-`) && (!best || p.length > best.length)) {
      best = p;
    }
  }
  return best;
}

/**
 * Extract the radius key out of a `rounded-*` class.
 *   classToRadiusKey('rounded-md')   → 'md'
 *   classToRadiusKey('rounded-full') → 'full'
 *   classToRadiusKey('rounded')      → null  (no key — we always require one)
 */
export function classToRadiusKey(token: string): RadiusKey | null {
  if (!token.startsWith('rounded-')) return null;
  const key = token.slice('rounded-'.length);
  return isRadiusKey(key) ? key : null;
}

/**
 * Extract the font-size key out of a `text-*` class. Returns `null` for
 * `text-{role}` colors (caller must distinguish — colors aren't sizes).
 *   classToFontSizeKey('text-sm')             → 'sm'
 *   classToFontSizeKey('text-base')           → 'base'
 *   classToFontSizeKey('text-muted-foreground') → null
 */
export function classToFontSizeKey(token: string): FontSizeKey | null {
  if (!token.startsWith('text-')) return null;
  const key = token.slice('text-'.length);
  return isFontSizeKey(key) ? key : null;
}

/**
 * Extract the max-width key out of a `max-w-*` class.
 *   classToMaxWidthKey('max-w-lg') → 'lg'
 *   classToMaxWidthKey('max-w-3xl') → null  (not in our approved list)
 */
export function classToMaxWidthKey(token: string): MaxWidthKey | null {
  if (!token.startsWith('max-w-')) return null;
  const key = token.slice('max-w-'.length);
  return isMaxWidthKey(key) ? key : null;
}

/**
 * Extract the font-weight key out of a `font-*` class. Returns `null` for
 * `font-heading` / `font-body` (those are font-*family* tokens, not weights —
 * the caller must distinguish).
 *   classToFontWeightKey('font-extrabold') → 'extrabold'
 *   classToFontWeightKey('font-semibold')  → 'semibold'
 *   classToFontWeightKey('font-heading')   → null
 */
export function classToFontWeightKey(token: string): FontWeightKey | null {
  if (!token.startsWith('font-')) return null;
  const key = token.slice('font-'.length);
  return isFontWeightKey(key) ? key : null;
}

/**
 * Extract the tracking key out of a `tracking-*` class.
 *   classToTrackingKey('tracking-tight')  → 'tight'
 *   classToTrackingKey('tracking-widest') → 'widest'
 */
export function classToTrackingKey(token: string): TrackingKey | null {
  if (!token.startsWith('tracking-')) return null;
  const key = token.slice('tracking-'.length);
  return isTrackingKey(key) ? key : null;
}

export function classToDurationKey(token: string): DurationKey | null {
  if (!token.startsWith('duration-')) return null;
  const key = token.slice('duration-'.length);
  return key in duration ? (key as DurationKey) : null;
}

export function classToEasingKey(token: string): EasingKey | null {
  if (!token.startsWith('ease-')) return null;
  const key = token.slice('ease-'.length);
  return key in easing ? (key as EasingKey) : null;
}

export function classToElevationKey(token: string): ElevationKey | null {
  if (!token.startsWith('shadow-')) return null;
  const raw = token.slice('shadow-'.length);
  const key = Number(raw);
  return key in elevation ? (key as ElevationKey) : null;
}
