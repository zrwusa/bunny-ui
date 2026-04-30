/**
 * Component semantic tokens — Layer 4 of the contract stack.
 *
 * Per `docs/architecture/ui-system-architecture/design-tokens-and-theme-architecture.md` §3.4,
 * global semantics alone are not enough for full re-skinning. Theme-critical
 * components need dedicated semantic surfaces such as `button.primary.bg` /
 * `button.primary.fg` / `dialog.overlay.bg`, so a brand can change a button's
 * surface treatment without forcing every app screen to override it locally.
 *
 * Each token in this file resolves to a **global semantic role** (a member of
 * `colorRoles`), not to a hex literal. That keeps the brand-resolution layer
 * (themes/index.ts) the only place where role → hex happens.
 *
 * Status note (2026-04-28)
 * ------------------------
 * The current bunny-ui consumes global semantic tokens directly in
 * `ui-web/src/ui/button.tsx` etc. (e.g. `bg-primary`). That's fine when every
 * brand wants the same role mapping. The component-semantic layer is the
 * **escape valve** for brands that want a different mapping — e.g. a brand
 * whose Button primary should use `accent` instead of `primary`. Component
 * code should migrate to consume this map (instead of the global role
 * directly) when the first brand needs that flexibility, not before.
 *
 * The verifier already enforces that every value below is a valid `ColorRole`,
 * so adding a typo (`'primaryy'`) fails the build before it can ship.
 */

import type { ColorRole } from '../roles';

interface BadgeVariantSemantic {
  readonly bg: ColorRole;
  readonly fg: ColorRole;
  readonly border?: ColorRole;
}

interface BadgeSemantic {
  readonly default: BadgeVariantSemantic;
  readonly secondary: BadgeVariantSemantic;
  readonly destructive: BadgeVariantSemantic;
  readonly success: BadgeVariantSemantic;
  readonly warning: BadgeVariantSemantic;
  readonly concern: BadgeVariantSemantic;
  readonly info: BadgeVariantSemantic;
  readonly outline: BadgeVariantSemantic;
}

interface ButtonVariantSemantic {
  /** Resting background. */
  readonly bg: ColorRole;
  /** Resting foreground (label + icon). */
  readonly fg: ColorRole;
  /** Border colour, if the variant uses a visible border. */
  readonly border?: ColorRole;
  /** Hover background. */
  readonly hoverBg?: ColorRole;
  /** Active background. */
  readonly activeBg?: ColorRole;
  /** Disabled background. */
  readonly disabledBg?: ColorRole;
  /** Disabled foreground. */
  readonly disabledFg?: ColorRole;
}

interface ButtonSemantic {
  readonly default: ButtonVariantSemantic;
  readonly destructive: ButtonVariantSemantic;
  readonly outline: ButtonVariantSemantic;
  readonly secondary: ButtonVariantSemantic;
  readonly ghost: ButtonVariantSemantic;
  readonly link: ButtonVariantSemantic;
  /** Focus ring is shared across all variants. */
  readonly focusRing: ColorRole;
}

interface AppHeaderSemantic {
  readonly bg: ColorRole;
  readonly fg: ColorRole;
  readonly iconFg: ColorRole;
}

interface BottomNavigationSemantic {
  readonly barBg: ColorRole;
  readonly barBorder: ColorRole;
  readonly activeIconFg: ColorRole;
  readonly inactiveIconFg: ColorRole;
  readonly activeLabelFg: ColorRole;
  readonly inactiveLabelFg: ColorRole;
  readonly activeIndicatorBg: ColorRole;
}

interface CardSemantic {
  /** Card surface. */
  readonly bg: ColorRole;
  /** Card foreground. */
  readonly fg: ColorRole;
  /** Card border. */
  readonly border: ColorRole;
}

interface DashboardCardSemantic {
  /** Category/navigation icon colour. */
  readonly iconFg: ColorRole;
}

interface ScheduleCardSemantic {
  /** Recommended/desired schedule item icon colour. */
  readonly iconFg: ColorRole;
}

interface ChartSemantic {
  readonly primary: ColorRole;
  readonly track: ColorRole;
  readonly surface: ColorRole;
  readonly labelFg: ColorRole;
  readonly mutedLabelFg: ColorRole;
  readonly petalBg: ColorRole;
  readonly pointBg: ColorRole;
  readonly neutralIconFg: ColorRole;
}

interface CheckboxSemantic {
  readonly bg: ColorRole;
  readonly fg: ColorRole;
  readonly border: ColorRole;
  readonly checkedBg: ColorRole;
  readonly checkedFg: ColorRole;
  readonly disabledBg: ColorRole;
  readonly disabledFg: ColorRole;
  readonly focusRing: ColorRole;
}

interface DialogSemantic {
  /** Overlay behind the modal. Alpha lives on the `componentContracts.dialog.overlayAlpha` numeric. */
  readonly overlayBg: ColorRole;
  /** Card surface. */
  readonly contentBg: ColorRole;
  /** Card foreground (title, body). */
  readonly contentFg: ColorRole;
  /** Border around the card, if any. */
  readonly border: ColorRole;
}

interface AvatarSemantic {
  /** Fallback surface (when no image loads). */
  readonly fallbackBg: ColorRole;
  /** Fallback letter colour. */
  readonly fallbackFg: ColorRole;
}

interface HeadingSemantic {
  /** Default heading colour. */
  readonly fg: ColorRole;
}

interface FieldSemantic {
  /** Label text colour. */
  readonly labelFg: ColorRole;
  /** Description/helper text colour. */
  readonly descriptionFg: ColorRole;
  /** Error text colour. */
  readonly errorFg: ColorRole;
  /** Required marker colour. */
  readonly requiredFg: ColorRole;
}

interface RadioGroupSemantic {
  readonly bg: ColorRole;
  readonly border: ColorRole;
  readonly indicatorBg: ColorRole;
  readonly checkedBorder: ColorRole;
  readonly disabledBg: ColorRole;
  readonly focusRing: ColorRole;
}

interface SeparatorSemantic {
  /** Divider colour. */
  readonly bg: ColorRole;
}

interface SheetSemantic {
  readonly overlayBg: ColorRole;
  readonly contentBg: ColorRole;
  readonly contentFg: ColorRole;
  readonly border: ColorRole;
}

interface SliderSemantic {
  readonly trackBg: ColorRole;
  readonly fillBg: ColorRole;
  readonly thumbBg: ColorRole;
  readonly thumbBorder: ColorRole;
  readonly markBg: ColorRole;
  readonly valueFg: ColorRole;
  readonly markLabelFg: ColorRole;
  readonly focusRing: ColorRole;
}

interface SwitchSemantic {
  readonly checkedBg: ColorRole;
  readonly uncheckedBg: ColorRole;
  readonly thumbBg: ColorRole;
  readonly disabledBg: ColorRole;
  readonly focusRing: ColorRole;
}

interface TabsSemantic {
  /** Trigger-list surface. */
  readonly listBg: ColorRole;
  /** Active trigger surface. */
  readonly triggerActiveBg: ColorRole;
  /** Active trigger foreground. */
  readonly triggerActiveFg: ColorRole;
  /** Inactive trigger foreground. */
  readonly triggerInactiveFg: ColorRole;
  /** Focus ring colour. */
  readonly focusRing: ColorRole;
}

interface ListItemSemantic {
  readonly bg: ColorRole;
  readonly fg: ColorRole;
  readonly descriptionFg: ColorRole;
  readonly border: ColorRole;
  readonly hoverBg: ColorRole;
  readonly activeBg: ColorRole;
  readonly disabledFg: ColorRole;
  readonly focusRing: ColorRole;
}

interface ToastSemantic {
  readonly bg: ColorRole;
  readonly fg: ColorRole;
  readonly descriptionFg: ColorRole;
  readonly border: ColorRole;
  readonly successBg: ColorRole;
  readonly successFg: ColorRole;
  readonly warningBg: ColorRole;
  readonly warningFg: ColorRole;
  readonly concernBg: ColorRole;
  readonly concernFg: ColorRole;
  readonly infoBg: ColorRole;
  readonly infoFg: ColorRole;
}

interface InputSemantic {
  /** Control surface. */
  readonly bg: ColorRole;
  /** Control text colour. */
  readonly fg: ColorRole;
  /** Placeholder / supporting text colour. */
  readonly placeholder: ColorRole;
  /** Resting border colour. */
  readonly border: ColorRole;
  /** Focus ring colour. */
  readonly focusRing: ColorRole;
  /** Error border and focus ring colour. */
  readonly error: ColorRole;
  /** Disabled surface. */
  readonly disabledBg: ColorRole;
  /** Disabled text colour. */
  readonly disabledFg: ColorRole;
}

export interface ComponentSemantics {
  readonly appHeader: AppHeaderSemantic;
  readonly button: ButtonSemantic;
  readonly bottomNavigation: BottomNavigationSemantic;
  readonly card: CardSemantic;
  readonly dashboardCard: DashboardCardSemantic;
  readonly scheduleCard: ScheduleCardSemantic;
  readonly chart: ChartSemantic;
  readonly checkbox: CheckboxSemantic;
  readonly dialog: DialogSemantic;
  readonly avatar: AvatarSemantic;
  readonly badge: BadgeSemantic;
  readonly heading: HeadingSemantic;
  readonly field: FieldSemantic;
  readonly input: InputSemantic;
  readonly listItem: ListItemSemantic;
  readonly radioGroup: RadioGroupSemantic;
  readonly separator: SeparatorSemantic;
  readonly sheet: SheetSemantic;
  readonly slider: SliderSemantic;
  readonly switch: SwitchSemantic;
  readonly tabs: TabsSemantic;
  readonly textarea: InputSemantic;
  readonly toast: ToastSemantic;
}

/**
 * Concrete component-semantic mappings. Every value is a `ColorRole` — the
 * verifier asserts membership at build time so a typo can't ship.
 */
export const componentSemantics: ComponentSemantics = Object.freeze({
  appHeader: Object.freeze({
    bg: 'primary',
    fg: 'brand-chrome-foreground',
    iconFg: 'brand-chrome-foreground',
  }),
  button: Object.freeze({
    default: Object.freeze({
      bg: 'primary',
      fg: 'primary-foreground',
      hoverBg: 'primary-hover',
      activeBg: 'primary-active',
      disabledBg: 'primary-disabled',
      disabledFg: 'primary-foreground',
    }),
    destructive: Object.freeze({
      bg: 'destructive',
      fg: 'destructive-foreground',
      hoverBg: 'destructive-hover',
      activeBg: 'destructive-active',
      disabledBg: 'destructive-disabled',
      disabledFg: 'destructive-foreground',
    }),
    outline: Object.freeze({
      bg: 'background',
      fg: 'foreground',
      border: 'input',
      hoverBg: 'accent-hover',
      activeBg: 'accent-active',
      disabledBg: 'background',
      disabledFg: 'muted-foreground',
    }),
    secondary: Object.freeze({
      bg: 'secondary',
      fg: 'secondary-foreground',
      hoverBg: 'secondary-hover',
      activeBg: 'secondary-active',
      disabledBg: 'secondary-disabled',
      disabledFg: 'muted-foreground',
    }),
    ghost: Object.freeze({
      bg: 'background',
      fg: 'foreground',
      hoverBg: 'accent-hover',
      activeBg: 'accent-active',
      disabledBg: 'background',
      disabledFg: 'muted-foreground',
    }),
    link: Object.freeze({
      bg: 'background',
      fg: 'primary-accent',
      hoverBg: 'background',
      activeBg: 'background',
      disabledFg: 'muted-foreground',
    }),
    focusRing: 'ring',
  }),
  bottomNavigation: Object.freeze({
    barBg: 'background',
    barBorder: 'border',
    activeIconFg: 'primary',
    inactiveIconFg: 'muted-foreground',
    activeLabelFg: 'primary',
    inactiveLabelFg: 'muted-foreground',
    activeIndicatorBg: 'primary',
  }),
  card: Object.freeze({
    bg: 'card',
    fg: 'card-foreground',
    border: 'border',
  }),
  dashboardCard: Object.freeze({
    iconFg: 'muted-foreground',
  }),
  scheduleCard: Object.freeze({
    iconFg: 'muted-foreground',
  }),
  chart: Object.freeze({
    primary: 'primary',
    track: 'border',
    surface: 'card',
    labelFg: 'foreground',
    mutedLabelFg: 'muted-foreground',
    petalBg: 'success-subtle',
    pointBg: 'primary',
    neutralIconFg: 'muted-foreground',
  }),
  checkbox: Object.freeze({
    bg: 'background',
    fg: 'foreground',
    border: 'input',
    checkedBg: 'primary',
    checkedFg: 'primary-foreground',
    disabledBg: 'muted',
    disabledFg: 'muted-foreground',
    focusRing: 'ring',
  }),
  dialog: Object.freeze({
    overlayBg: 'foreground',
    contentBg: 'background',
    contentFg: 'foreground',
    border: 'border',
  }),
  avatar: Object.freeze({
    fallbackBg: 'muted',
    fallbackFg: 'muted-foreground',
  }),
  badge: Object.freeze({
    default: Object.freeze({ bg: 'primary', fg: 'primary-foreground' }),
    secondary: Object.freeze({ bg: 'secondary', fg: 'secondary-foreground' }),
    destructive: Object.freeze({
      bg: 'destructive',
      fg: 'destructive-foreground',
    }),
    success: Object.freeze({
      bg: 'success-subtle',
      fg: 'success-subtle-foreground',
      border: 'success',
    }),
    warning: Object.freeze({
      bg: 'warning-subtle',
      fg: 'warning-subtle-foreground',
      border: 'warning',
    }),
    concern: Object.freeze({
      bg: 'concern-subtle',
      fg: 'concern-subtle-foreground',
      border: 'concern',
    }),
    info: Object.freeze({
      bg: 'info-subtle',
      fg: 'info-subtle-foreground',
      border: 'info',
    }),
    outline: Object.freeze({
      bg: 'background',
      fg: 'foreground',
      border: 'border',
    }),
  }),
  heading: Object.freeze({
    fg: 'foreground',
  }),
  field: Object.freeze({
    labelFg: 'foreground',
    descriptionFg: 'muted-foreground',
    errorFg: 'destructive',
    requiredFg: 'destructive',
  }),
  input: Object.freeze({
    bg: 'background',
    fg: 'foreground',
    placeholder: 'muted-foreground',
    border: 'input',
    focusRing: 'ring',
    error: 'destructive',
    disabledBg: 'muted',
    disabledFg: 'muted-foreground',
  }),

  listItem: Object.freeze({
    bg: 'card',
    fg: 'card-foreground',
    descriptionFg: 'muted-foreground',
    border: 'border',
    hoverBg: 'accent-hover',
    activeBg: 'accent-active',
    disabledFg: 'muted-foreground',
    focusRing: 'ring',
  }),
  radioGroup: Object.freeze({
    bg: 'background',
    border: 'input',
    indicatorBg: 'primary',
    checkedBorder: 'primary',
    disabledBg: 'muted',
    focusRing: 'ring',
  }),
  separator: Object.freeze({
    bg: 'border',
  }),

  sheet: Object.freeze({
    overlayBg: 'foreground',
    contentBg: 'background',
    contentFg: 'foreground',
    border: 'border',
  }),
  slider: Object.freeze({
    trackBg: 'border',
    fillBg: 'primary',
    thumbBg: 'primary',
    thumbBorder: 'card',
    markBg: 'border',
    valueFg: 'primary-accent',
    markLabelFg: 'muted-foreground',
    focusRing: 'ring',
  }),
  switch: Object.freeze({
    checkedBg: 'primary',
    uncheckedBg: 'muted',
    thumbBg: 'background',
    disabledBg: 'muted',
    focusRing: 'ring',
  }),
  tabs: Object.freeze({
    listBg: 'muted',
    triggerActiveBg: 'background',
    triggerActiveFg: 'foreground',
    triggerInactiveFg: 'muted-foreground',
    focusRing: 'ring',
  }),
  toast: Object.freeze({
    bg: 'card',
    fg: 'card-foreground',
    descriptionFg: 'muted-foreground',
    border: 'border',
    successBg: 'success-subtle',
    successFg: 'success-subtle-foreground',
    warningBg: 'warning-subtle',
    warningFg: 'warning-subtle-foreground',
    concernBg: 'concern-subtle',
    concernFg: 'concern-subtle-foreground',
    infoBg: 'info-subtle',
    infoFg: 'info-subtle-foreground',
  }),
  textarea: Object.freeze({
    bg: 'background',
    fg: 'foreground',
    placeholder: 'muted-foreground',
    border: 'input',
    focusRing: 'ring',
    error: 'destructive',
    disabledBg: 'muted',
    disabledFg: 'muted-foreground',
  }),
});
