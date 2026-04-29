/**
 * Semantic layer. Role names are brand/mode-agnostic — they describe intent,
 * not value. Per-theme values live in `../themes/`.
 *
 * Architecture:
 *   baseRoles    — surface/text/border/ring roles (shadcn convention + product intents)
 *   stateRoles   — hover/active/disabled variants for 4 interactive base roles
 *   colorRoles   — union: all 31 role names
 *
 * A role is defined *independently* of how it's used in CSS. The `tailwind-preset`
 * and CSS codegen are responsible for translating `colorRoles` into CSS variables.
 */

/**
 * Base surface/text/border roles. Each role has a meaning that holds across themes:
 *   background       — page fill
 *   foreground       — primary text on `background`
 *   card             — raised surface fill (modals, panels)
 *   card-foreground  — text on `card`
 *   popover          — floating surface fill (menus, tooltips)
 *   popover-foreground
 *   primary          — dominant brand surface (CTA buttons)
 *   primary-foreground
 *   primary-accent   — brand-hued text/icon accent for broad surfaces
 *   brand-chrome-foreground — expressive foreground for branded chrome/header surfaces
 *   secondary        — secondary action surface (neutral)
 *   secondary-foreground
 *   muted            — low-emphasis surface (disabled-ish, subtle bg)
 *   muted-foreground — low-emphasis text (captions, meta)
 *   accent           — interaction-hint surface (hover, highlighted row)
 *   accent-foreground
 *   destructive      — destructive-intent surface (delete confirm)
 *   destructive-foreground
 *   border           — neutral divider / outline stroke
 *   input            — form input background/border
 *   ring             — focus ring color
 */
export const baseRoles = [
  'background',
  'foreground',
  'card',
  'card-foreground',
  'popover',
  'popover-foreground',
  'primary',
  'primary-foreground',
  'primary-accent',
  'brand-chrome-foreground',
  'secondary',
  'secondary-foreground',
  'muted',
  'muted-foreground',
  'accent',
  'accent-foreground',
  'destructive',
  'destructive-foreground',
  'success',
  'success-foreground',
  'success-subtle',
  'success-subtle-foreground',
  'warning',
  'warning-foreground',
  'warning-subtle',
  'warning-subtle-foreground',
  'concern',
  'concern-foreground',
  'concern-subtle',
  'concern-subtle-foreground',
  'info',
  'info-foreground',
  'info-subtle',
  'info-subtle-foreground',
  'chart-good',
  'chart-caution',
  'chart-risk',
  'chart-neutral',
  'border',
  'input',
  'ring',
] as const;

export type BaseRole = (typeof baseRoles)[number];

/**
 * State-axis roles. Only the 4 *interactive* base roles get state variants —
 * passive roles (background, card, muted) don't need hover/active.
 *
 * State pattern: `<role>-<state>` where state ∈ { hover, active, disabled }.
 * Focus is handled by the `ring` role, not per-role. Loading is a component
 * concern (spinner + pointer-events none), not a color token.
 */
export const interactiveRoles = ['primary', 'secondary', 'accent', 'destructive'] as const;
export const interactionStates = ['hover', 'active', 'disabled'] as const;

export type InteractiveRole = (typeof interactiveRoles)[number];
export type InteractionState = (typeof interactionStates)[number];

export const stateRoles = interactiveRoles.flatMap((role) =>
  interactionStates.map((state) => `${role}-${state}` as const)
);

export type StateRole = (typeof stateRoles)[number];

/**
 * All color roles (base + state). Every theme cell MUST provide a value
 * for every entry here — missing entries fail the contract test in Phase 5.
 */
export const colorRoles = [...baseRoles, ...stateRoles] as const;
export type ColorRole = (typeof colorRoles)[number];

/**
 * Foreground/background pairs gated by the codegen a11y check.
 *
 * Two tiers (WCAG 2.1):
 *   strict — must pass 4.5:1 (AA normal text). Used for body copy and button labels.
 *   large  — must pass 3.0:1 (AA large text / UI components). Used for
 *            caption/meta roles where the text is understood to be secondary.
 *
 * Keep this list exhaustive — if a role pair isn't listed here, it's not
 * gated, and that should be a deliberate choice.
 */
export const strictContrastPairs = [
  ['background', 'foreground'],
  ['card', 'card-foreground'],
  ['popover', 'popover-foreground'],
  ['primary', 'primary-foreground'],
  ['secondary', 'secondary-foreground'],
  ['accent', 'accent-foreground'],
  ['destructive', 'destructive-foreground'],
  ['success', 'success-foreground'],
  ['success-subtle', 'success-subtle-foreground'],
  ['warning', 'warning-foreground'],
  ['warning-subtle', 'warning-subtle-foreground'],
  ['concern', 'concern-foreground'],
  ['concern-subtle', 'concern-subtle-foreground'],
  ['info', 'info-foreground'],
  ['info-subtle', 'info-subtle-foreground'],
] as const satisfies ReadonlyArray<readonly [BaseRole, BaseRole]>;

/**
 * `muted` is designed for low-emphasis text (captions, metadata). Forcing
 * AA-normal here would squeeze it up toward foreground, erasing the hierarchy.
 * WCAG AA-large (3:1) is the correct gate for this role.
 */
export const largeContrastPairs = [['muted', 'muted-foreground']] as const satisfies ReadonlyArray<
  readonly [BaseRole, BaseRole]
>;

/** Union — kept for any code that wants to iterate all gated pairs. */
export const contrastPairs = [...strictContrastPairs, ...largeContrastPairs];
export { semanticColorPairs, softInkForegroundRoles } from './color-pairs';
export type { SemanticColorPair } from './color-pairs';

/**
 * Component contracts and classes live in dedicated modules — see those
 * files for the why. Re-exported here so the public surface stays a single
 * import: `from '@bunny-ui/design-tokens'`.
 *
 *   `scale-bridge`        — px↔key conversion, `SpacingPx` type guard,
 *                            class→px parser used by the verifier
 *   `component-contracts` — typed px / key values (the contract)
 *   `component-classes`   — literal Tailwind class strings (the realisation)
 *
 * The two stay in sync because `scripts/verify.ts` cross-checks them.
 */
export * from './scale-bridge';
export { componentContracts } from './component-contracts';
export type { ComponentContracts } from './component-contracts';
export { componentClasses } from './component-classes';
export type { ComponentClasses } from './component-classes';
export { componentSemantics } from './component-semantics';
export type { ComponentSemantics } from './component-semantics';
