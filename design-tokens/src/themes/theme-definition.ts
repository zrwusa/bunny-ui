/**
 * Theme input contract — the formal `ThemeDefinition` shape every official
 * brand must conform to.
 *
 * Why this layer exists
 * ---------------------
 * `docs/architecture/ui-system-architecture/design-tokens-and-theme-architecture.md` §5
 * specifies that "every official theme must be formalized as a governed input
 * definition" with explicit `meta`, `foundations`, `semantics`, and `recipes`
 * fields. The verifier asserts every brand provides each.
 *
 * Phase 1 honest reality
 * ----------------------
 * Brands share recipe keys and base token scales, but may override non-color
 * foundation values through governed style profiles. This lets the MVP prove
 * that theme switching can change spacing, radius, and typography scale — not
 * only palette — while recipes still reference approved token keys.
 *
 * Rather than pretend each brand has its own copy (which would invite drift),
 * we model the contract as: each brand provides a *reference* to the shared
 * foundation/recipe, plus its own resolved color slice. When Phase 2 adds
 * brand-specific recipe forks (e.g. calm uses softer radii), the field
 * already exists and turns from "shared reference" into "branch override".
 *
 * The interface is intentionally a superset: optional fields hold space for
 * components we haven't built yet (sheet/tabs/nav/badge/toast/listItem) so
 * brands stay declaration-complete as components fill in.
 */

import {
  type BrandName,
  type BrandPalette,
  type BrandStyleProfile,
  brandNames,
  brandPalettes,
  brandRoleStrategies,
  brandStyleProfiles,
} from '../raw';
import { elevation } from '../raw/elevation';
import { duration, easing } from '../raw/motion';
import { radii } from '../raw/radii';
import { spacing } from '../raw/spacing';
import {
  fontFamilies,
  fontSizes,
  fontWeights,
  letterSpacing,
  lineHeights,
} from '../raw/typography';
import { type AvatarRecipe, avatarRecipe } from '../recipes/avatar';
import { type BadgeRecipe, badgeRecipe } from '../recipes/badge';
import { type BottomNavigationRecipe, bottomNavigationRecipe } from '../recipes/bottom-navigation';
import { type ButtonRecipe, buttonRecipe } from '../recipes/button';
import { type CardRecipe, cardRecipe } from '../recipes/card';
import { type CheckboxRecipe, checkboxRecipe } from '../recipes/checkbox';
import { type DialogRecipe, dialogRecipe } from '../recipes/dialog';
import { type FieldRecipe, fieldRecipe } from '../recipes/field';
import { type InputRecipe, inputRecipe } from '../recipes/input';
import { type ListItemRecipe, listItemRecipe } from '../recipes/list-item';
import { type RadioGroupRecipe, radioGroupRecipe } from '../recipes/radio-group';
import { type SeparatorRecipe, separatorRecipe } from '../recipes/separator';
import { type SheetRecipe, sheetRecipe } from '../recipes/sheet';
import { type SliderRecipe, sliderRecipe } from '../recipes/slider';
import { type SwitchRecipe, switchRecipe } from '../recipes/switch';
import { type TabsRecipe, tabsRecipe } from '../recipes/tabs';
import { type TextareaRecipe, textareaRecipe } from '../recipes/textarea';
import { type ToastRecipe, toastRecipe } from '../recipes/toast';
import { type TypographyRecipe, typographyRecipe } from '../recipes/typography';
import type { ColorRole } from '../roles';
import { type ComponentSemantics, componentSemantics } from '../semantics/component-semantics';
import { type Density, type Mode, densityValues, modeNames } from './dimensions';
// NOTE: import the resolved-themes module via a relative *file* path rather
// than the barrel. The barrel re-exports `themeDefinitions` from this file,
// so going through it would create a circular module-init order and fail at
// runtime with "Cannot access 'themes' before initialization".
import { type ThemeColors, themes } from './resolved';

/**
 * Brand-owned palette foundation. Today every brand ships exactly one palette
 * shape (neutral + brand accent + shared danger). Forks happen here when
 * Phase 2 adds e.g. brand-specific danger or success scales.
 */
export interface ColorFoundation {
  readonly palette: BrandPalette;
  /** Resolved per-mode color cells — output of the (palette × table) resolver. */
  readonly modes: Readonly<Record<Mode, { readonly colors: ThemeColors }>>;
}

/**
 * Centralised foundations. These are *not* per-brand today — every brand
 * references the same constants. The interface still requires the field so
 * that a Phase 2 brand fork has a typed seam to override into.
 */
export interface NonColorFoundations {
  readonly typography: {
    readonly families: typeof fontFamilies;
    readonly sizes: typeof fontSizes;
    readonly weights: typeof fontWeights;
    readonly lineHeights: typeof lineHeights;
    readonly letterSpacing: typeof letterSpacing;
  };
  readonly spacing: typeof spacing;
  readonly radius: typeof radii;
  readonly shadow: typeof elevation;
  readonly motion: {
    readonly duration: typeof duration;
    readonly easing: typeof easing;
  };
  /** Brand-owned non-color overrides layered over the base token scales. */
  readonly styleProfile: BrandStyleProfile;
  /** No `borderWidth` scale yet — mirrors spec §5 with `borderWidth?` optional. */
  readonly borderWidth?: unknown;
}

export interface Foundations {
  readonly color: ColorFoundation;
  readonly typography: NonColorFoundations['typography'];
  readonly spacing: NonColorFoundations['spacing'];
  readonly radius: NonColorFoundations['radius'];
  readonly shadow: NonColorFoundations['shadow'];
  readonly motion: NonColorFoundations['motion'];
  readonly styleProfile: NonColorFoundations['styleProfile'];
  readonly borderWidth?: NonColorFoundations['borderWidth'];
}

/**
 * Semantics layer — global role names + component-semantic surfaces.
 * Today both layers are brand-invariant, but the contract holds them as
 * brand-owned so a brand can override component semantics later (e.g. calm's
 * Button.primary resolves to `accent` instead of `primary`).
 */
export interface Semantics {
  /** All resolved `ColorRole` keys for the chosen mode — provided per-cell. */
  readonly global: { readonly roles: ReadonlyArray<ColorRole> };
  readonly components: ComponentSemantics;
}

/**
 * Recipes layer — class strings per component. Optional for components not
 * yet shipped; spec lists more components than this proof point currently
 * implements. The optional fields hold space without lying.
 */
export interface Recipes {
  readonly avatar: AvatarRecipe;
  readonly badge: BadgeRecipe;
  readonly bottomNavigation: BottomNavigationRecipe;
  readonly button: ButtonRecipe;
  readonly card: CardRecipe;
  readonly checkbox: CheckboxRecipe;
  readonly dialog: DialogRecipe;
  readonly field: FieldRecipe;
  readonly input: InputRecipe;
  readonly listItem: ListItemRecipe;
  readonly radioGroup: RadioGroupRecipe;
  readonly separator: SeparatorRecipe;
  readonly sheet: SheetRecipe;
  readonly slider: SliderRecipe;
  readonly switch: SwitchRecipe;
  readonly tabs: TabsRecipe;
  readonly textarea: TextareaRecipe;
  readonly toast: ToastRecipe;
  readonly typography: TypographyRecipe;
  readonly nav?: unknown;
}

export interface ThemeMeta {
  readonly brand: BrandName;
  /** SemVer of this brand's theme definition — bump on a breaking color shift. */
  readonly version: string;
  readonly supportedModes: ReadonlyArray<Mode>;
  readonly supportedDensities?: ReadonlyArray<Density>;
}

/**
 * The contract every brand fulfils. The verifier asserts:
 *   - meta.brand ∈ brandNames
 *   - foundations.color.modes covers every supportedMode
 *   - semantics.global.roles ⊇ colorRoles (no missing role)
 *   - semantics.components.button has every required variant
 *   - recipes.{avatar,badge,button,card,dialog,field,input,separator,tabs,textarea,typography} present (not optional today)
 */
export interface ThemeDefinition {
  readonly meta: ThemeMeta;
  readonly foundations: Foundations;
  readonly semantics: Semantics;
  readonly roleStrategy: (typeof brandRoleStrategies)[BrandName];
  readonly recipes: Recipes;
}

/**
 * Build the per-brand definition by composing shared foundations with the
 * brand's resolved color cells. Centralising this construction means the
 * three brands stay structurally identical — the only diff is `meta.brand`,
 * `foundations.color.palette`, and `foundations.color.modes`.
 *
 * If a brand ever needs a real fork (e.g. its own button recipe), it
 * graduates from this helper to a hand-written object.
 */
function buildThemeDefinition(brand: BrandName): ThemeDefinition {
  return Object.freeze({
    meta: Object.freeze({
      brand,
      version: '0.1.0',
      supportedModes: modeNames,
      supportedDensities: densityValues,
    }),
    foundations: Object.freeze({
      color: Object.freeze({
        palette: brandPalettes[brand],
        modes: themes[brand],
      }),
      typography: Object.freeze({
        families: fontFamilies,
        sizes: fontSizes,
        weights: fontWeights,
        lineHeights,
        letterSpacing,
      }),
      spacing,
      radius: radii,
      shadow: elevation,
      motion: Object.freeze({ duration, easing }),
      styleProfile: brandStyleProfiles[brand],
    }),
    semantics: Object.freeze({
      global: Object.freeze({
        roles: Object.keys(themes[brand].light.colors) as ColorRole[],
      }),
      components: componentSemantics,
    }),
    roleStrategy: brandRoleStrategies[brand],
    recipes: Object.freeze({
      avatar: avatarRecipe,
      badge: badgeRecipe,
      bottomNavigation: bottomNavigationRecipe,
      button: buttonRecipe,
      card: cardRecipe,
      checkbox: checkboxRecipe,
      dialog: dialogRecipe,
      field: fieldRecipe,
      input: inputRecipe,
      listItem: listItemRecipe,
      radioGroup: radioGroupRecipe,
      separator: separatorRecipe,
      sheet: sheetRecipe,
      slider: sliderRecipe,
      switch: switchRecipe,
      tabs: tabsRecipe,
      textarea: textareaRecipe,
      toast: toastRecipe,
      typography: typographyRecipe,
    }),
  });
}

/**
 * Per-brand theme definitions. Verifier asserts completeness against the
 * `ThemeDefinition` interface and against `colorRoles`. Apps should not
 * read these directly — go through `themes[brand][mode].colors` for
 * resolved values, or through ThemeProvider for runtime.
 */
export const themeDefinitions: Readonly<Record<BrandName, ThemeDefinition>> = Object.freeze(
  Object.fromEntries(brandNames.map((brand) => [brand, buildThemeDefinition(brand)])) as Record<
    BrandName,
    ThemeDefinition
  >
);
