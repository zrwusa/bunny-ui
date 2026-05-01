/**
 * Component contracts — the *numeric* source of truth for visual dimensions.
 *
 * Every entry is either:
 *   - a `SpacingPx` literal (px value reachable from the spacing scale), or
 *   - a `RadiusKey` / `FontSizeKey` / `MaxWidthKey` (a position in a Tailwind
 *     scale that the build will translate into a class).
 *
 * The point of typing each field this strictly is to make *invalid contracts
 * unrepresentable*. If a designer wants `button.height.lg = 50`, the
 * compiler refuses, because `50` is not in `SpacingPx`. They must either:
 *
 *   1. pick a value that is (e.g. `48`), or
 *   2. extend `raw/spacing.ts` with a new step (which propagates everywhere).
 *
 * That guarantees every contract value can be expressed by a literal Tailwind
 * class — the precondition for the no-arbitrary-values rule.
 *
 * **Do not put class strings in here.** The class strings live in
 * `component-classes.ts`, and the verifier proves the two stay in sync.
 */

import type {
  DurationKey,
  EasingKey,
  ElevationKey,
  FontSizeKey,
  FontWeightKey,
  MaxWidthKey,
  RadiusKey,
  SpacingPx,
  TrackingKey,
} from './scale-bridge';

interface AvatarContract {
  /** Square edge length per size. Used for `size-N` (height = width). */
  readonly size: Readonly<{
    sm: SpacingPx;
    md: SpacingPx;
    lg: SpacingPx;
    xl: SpacingPx;
  }>;
  /** Fallback-letter font size per avatar size. */
  readonly textSize: Readonly<{
    sm: FontSizeKey;
    md: FontSizeKey;
    lg: FontSizeKey;
    xl: FontSizeKey;
  }>;
  /** Border radius. Avatars are circular by convention. */
  readonly radius: RadiusKey;
}

interface BadgeContract {
  /** Compact badge height. */
  readonly height: SpacingPx;
  /** Horizontal inner padding. */
  readonly paddingX: SpacingPx;
  /** Gap between inline icon and label. */
  readonly gap: SpacingPx;
  /** Label font size. */
  readonly textSize: FontSizeKey;
  readonly radius: RadiusKey;
}

interface ButtonContract {
  /** Outer height per size. Width grows with content. */
  readonly height: Readonly<{
    sm: SpacingPx;
    md: SpacingPx;
    lg: SpacingPx;
  }>;
  /** Horizontal inner padding per size. */
  readonly paddingX: Readonly<{
    sm: SpacingPx;
    md: SpacingPx;
    lg: SpacingPx;
  }>;
  /** Label font size per button size. */
  readonly textSize: Readonly<{
    sm: FontSizeKey;
    md: FontSizeKey;
    lg: FontSizeKey;
  }>;
  /** Inline-icon edge length (applies inside `[&_svg]:size-{N}` on web). */
  readonly iconSize: SpacingPx;
  /** Square size for the dedicated icon-only button variant. */
  readonly iconButtonSize: SpacingPx;
  /** Gap between adjacent label + icon. */
  readonly gap: SpacingPx;
  readonly radius: RadiusKey;
  /**
   * Minimum touch target (WCAG 2.5.5 — 44 CSS px). This is a *threshold*, not
   * a value that produces a class, so it isn't constrained to `SpacingPx`.
   * The verifier asserts `height.lg >= minTouchTarget`, so shrinking the
   * largest button below the rule is a build-time failure.
   */
  readonly minTouchTarget: number;
}

interface CardContract {
  /** Inner padding per density-like size. */
  readonly padding: Readonly<{
    sm: SpacingPx;
    md: SpacingPx;
    lg: SpacingPx;
  }>;
  /** Default vertical gap for simple card stacks. */
  readonly gap: SpacingPx;
  /** Surface border width in CSS px. */
  readonly borderWidth: 1;
  /** Default inline-surface elevation. */
  readonly elevation: ElevationKey;
  /** Gap between title and description inside the header. */
  readonly headerGap: SpacingPx;
  /** Gap between footer actions. */
  readonly footerGap: SpacingPx;
  readonly radius: RadiusKey;
}

interface CheckboxContract {
  readonly size: SpacingPx;
  readonly iconSize: SpacingPx;
  readonly radius: RadiusKey;
  readonly borderWidth: 1;
}

interface DialogContract {
  /** Tailwind max-w key — the floating card never exceeds this width. */
  readonly contentMaxWidth: MaxWidthKey;
  /** Inner padding of the content surface. */
  readonly contentPadding: SpacingPx;
  /** Vertical gap between header / body / footer. */
  readonly contentGap: SpacingPx;
  /** Gap between title and description inside the header. */
  readonly headerGap: SpacingPx;
  /** Gap between footer buttons. */
  readonly footerGap: SpacingPx;
  /** Square size of the close button hit area. */
  readonly closeButtonSize: SpacingPx;
  /** Edge length of the close icon glyph. */
  readonly closeIconSize: SpacingPx;
  /** Padding on the overlay so content has breathing room on small screens. */
  readonly overlayPadding: SpacingPx;
  readonly radius: RadiusKey;
  readonly borderWidth: 1;
  /** Floating-surface elevation. */
  readonly elevation: ElevationKey;
  /** Overlay/content animation duration. */
  readonly motionDuration: DurationKey;
  /** Overlay/content animation easing. */
  readonly motionEasing: EasingKey;
  /**
   * Backdrop opacity for the overlay. Stays alongside the rest of the
   * dialog contract because every component picks its own — same surface
   * tokens, different alphas.
   */
  readonly overlayAlpha: number;
}

interface FloatingActionButtonContract {
  /** Square edge length for the floating action hit target. */
  readonly size: SpacingPx;
  readonly radius: RadiusKey;
  readonly borderWidth: 1;
  readonly elevation: ElevationKey;
}

interface FieldContract {
  /** Vertical gap between label, control, helper, and error. */
  readonly gap: SpacingPx;
  /** Gap between label text and required marker. */
  readonly labelGap: SpacingPx;
  /** Label font size. */
  readonly labelTextSize: FontSizeKey;
  /** Helper/error font size. */
  readonly helperTextSize: FontSizeKey;
}

interface InputContract {
  /** Outer height per size. */
  readonly height: Readonly<{
    sm: SpacingPx;
    md: SpacingPx;
    lg: SpacingPx;
  }>;
  /** Horizontal inner padding per size. */
  readonly paddingX: Readonly<{
    sm: SpacingPx;
    md: SpacingPx;
    lg: SpacingPx;
  }>;
  /** Text font size per input size. */
  readonly textSize: Readonly<{
    sm: FontSizeKey;
    md: FontSizeKey;
    lg: FontSizeKey;
  }>;
  readonly radius: RadiusKey;
}

/**
 * Typography contract — the *governable* subset of the heading/paragraph
 * defaults shadcn ships. We deliberately track only the three knobs developers
 * reach for daily (size / weight / tracking). Auxiliary classes — `scroll-m-N`,
 * `text-balance`, `border-b`, complex descendant selectors — live in
 * `component-classes.ts` as honest literal strings; they are visible in the
 * source but not policed by this contract.
 *
 * Why limit it: every field below is a value the verifier *cross-checks*
 * against the class string. Adding `lineHeight` here would require either a
 * `leading-N` step the spacing scale doesn't currently express (`leading-7` =
 * 28px ↔ no `7` in `SPACING_PX`) or a parallel scale we'd have to govern. The
 * carrying-cost isn't worth the return for a default text element.
 */

interface RadioGroupContract {
  readonly gap: SpacingPx;
  readonly itemSize: SpacingPx;
  readonly indicatorSize: SpacingPx;
  readonly radius: RadiusKey;
  readonly borderWidth: 1;
}

interface SeparatorContract {
  /** One-pixel divider thickness. */
  readonly thickness: SpacingPx;
}

interface SheetContract {
  readonly contentMaxWidth: MaxWidthKey;
  readonly contentPadding: SpacingPx;
  readonly contentGap: SpacingPx;
  readonly headerGap: SpacingPx;
  readonly footerGap: SpacingPx;
  readonly closeButtonSize: SpacingPx;
  readonly closeIconSize: SpacingPx;
  readonly overlayPadding: SpacingPx;
  readonly radius: RadiusKey;
  readonly borderWidth: 1;
  readonly elevation: ElevationKey;
  readonly motionDuration: DurationKey;
  readonly motionEasing: EasingKey;
}

interface SwitchContract {
  readonly width: SpacingPx;
  readonly height: SpacingPx;
  readonly padding: SpacingPx;
  readonly thumbSize: SpacingPx;
  readonly radius: RadiusKey;
  readonly thumbRadius: RadiusKey;
}

interface TabsContract {
  /** Padding around the tab trigger list. */
  readonly listPadding: SpacingPx;
  /** Gap between triggers. */
  readonly listGap: SpacingPx;
  /** Trigger height. */
  readonly triggerHeight: SpacingPx;
  /** Trigger horizontal padding. */
  readonly triggerPaddingX: SpacingPx;
  /** Trigger label font size. */
  readonly triggerTextSize: FontSizeKey;
  readonly triggerRadius: RadiusKey;
  readonly triggerElevation: ElevationKey;
  /** Gap inside tab content stacks. */
  readonly contentGap: SpacingPx;
}

interface ListItemContract {
  /** Minimum row height; rows can grow with multiline descriptions. */
  readonly minHeight: SpacingPx;
  readonly paddingX: SpacingPx;
  readonly paddingY: SpacingPx;
  /** Gap between leading slot, content, and trailing slot. */
  readonly gap: SpacingPx;
  /** Gap between title and description inside the content column. */
  readonly contentGap: SpacingPx;
  readonly titleTextSize: FontSizeKey;
  readonly descriptionTextSize: FontSizeKey;
  readonly radius: RadiusKey;
  readonly borderWidth: 1;
}

interface TextareaContract {
  /** Minimum height per size. */
  readonly minHeight: Readonly<{
    sm: SpacingPx;
    md: SpacingPx;
    lg: SpacingPx;
  }>;
  /** Horizontal inner padding per size. */
  readonly paddingX: Readonly<{
    sm: SpacingPx;
    md: SpacingPx;
    lg: SpacingPx;
  }>;
  /** Vertical inner padding per size. */
  readonly paddingY: Readonly<{
    sm: SpacingPx;
    md: SpacingPx;
    lg: SpacingPx;
  }>;
  /** Text font size per textarea size. */
  readonly textSize: Readonly<{
    sm: FontSizeKey;
    md: FontSizeKey;
    lg: FontSizeKey;
  }>;
  readonly radius: RadiusKey;
}

interface ToastContract {
  readonly padding: SpacingPx;
  readonly gap: SpacingPx;
  readonly titleTextSize: FontSizeKey;
  readonly descriptionTextSize: FontSizeKey;
  readonly radius: RadiusKey;
  readonly borderWidth: 1;
  readonly elevation: ElevationKey;
}

interface TypographyHeadingContract {
  readonly fontSize: FontSizeKey;
  readonly fontWeight: FontWeightKey;
  readonly tracking: TrackingKey;
}

interface TypographyContract {
  readonly h1: TypographyHeadingContract;
  readonly h2: TypographyHeadingContract;
  readonly h3: TypographyHeadingContract;
  readonly h4: TypographyHeadingContract;
}

export interface ComponentContracts {
  readonly avatar: AvatarContract;
  readonly badge: BadgeContract;
  readonly button: ButtonContract;
  readonly card: CardContract;
  readonly checkbox: CheckboxContract;
  readonly dialog: DialogContract;
  readonly field: FieldContract;
  readonly floatingActionButton: FloatingActionButtonContract;
  readonly input: InputContract;
  readonly listItem: ListItemContract;
  readonly radioGroup: RadioGroupContract;
  readonly separator: SeparatorContract;
  readonly sheet: SheetContract;
  readonly switch: SwitchContract;
  readonly tabs: TabsContract;
  readonly textarea: TextareaContract;
  readonly toast: ToastContract;
  readonly typography: TypographyContract;
}

/**
 * Concrete contract values. Kept tight on purpose — every number here turns
 * into a literal Tailwind class on the next layer, so growth is deliberate.
 */
export const componentContracts: ComponentContracts = Object.freeze({
  avatar: Object.freeze({
    size: Object.freeze({ sm: 32, md: 40, lg: 48, xl: 64 }),
    textSize: Object.freeze({ sm: 'xs', md: 'sm', lg: 'base', xl: 'lg' }),
    radius: 'full',
  }),
  badge: Object.freeze({
    height: 24,
    paddingX: 8,
    gap: 4,
    textSize: 'xs',
    radius: 'full',
  }),
  button: Object.freeze({
    height: Object.freeze({ sm: 40, md: 48, lg: 48 }),
    paddingX: Object.freeze({ sm: 12, md: 16, lg: 24 }),
    textSize: Object.freeze({ sm: 'xs', md: 'sm', lg: 'base' }),
    iconSize: 16,
    iconButtonSize: 48,
    gap: 8,
    radius: 'md',
    minTouchTarget: 44,
  }),
  card: Object.freeze({
    padding: Object.freeze({ sm: 16, md: 24, lg: 32 }),
    gap: 16,
    borderWidth: 1,
    elevation: 1,
    headerGap: 6,
    footerGap: 8,
    radius: 'lg',
  }),
  checkbox: Object.freeze({
    size: 20,
    iconSize: 12,
    radius: 'sm',
    borderWidth: 1,
  }),
  dialog: Object.freeze({
    contentMaxWidth: 'lg',
    contentPadding: 24,
    contentGap: 16,
    headerGap: 6,
    footerGap: 8,
    closeButtonSize: 32,
    closeIconSize: 16,
    overlayPadding: 16,
    radius: 'lg',
    borderWidth: 1,
    elevation: 3,
    motionDuration: 'base',
    motionEasing: 'standard',
    overlayAlpha: 0.5,
  }),
  field: Object.freeze({
    gap: 8,
    labelGap: 4,
    labelTextSize: 'sm',
    helperTextSize: 'xs',
  }),
  floatingActionButton: Object.freeze({
    size: 56,
    radius: 'full',
    borderWidth: 1,
    elevation: 3,
  }),
  input: Object.freeze({
    height: Object.freeze({ sm: 32, md: 40, lg: 48 }),
    paddingX: Object.freeze({ sm: 12, md: 12, lg: 16 }),
    textSize: Object.freeze({ sm: 'xs', md: 'sm', lg: 'base' }),
    radius: 'md',
  }),

  listItem: Object.freeze({
    minHeight: 48,
    paddingX: 16,
    paddingY: 12,
    gap: 12,
    contentGap: 4,
    titleTextSize: 'sm',
    descriptionTextSize: 'xs',
    radius: 'lg',
    borderWidth: 1,
  }),
  radioGroup: Object.freeze({
    gap: 12,
    itemSize: 20,
    indicatorSize: 8,
    radius: 'full',
    borderWidth: 1,
  }),
  separator: Object.freeze({
    thickness: 1,
  }),

  sheet: Object.freeze({
    contentMaxWidth: 'md',
    contentPadding: 24,
    contentGap: 16,
    headerGap: 6,
    footerGap: 8,
    closeButtonSize: 32,
    closeIconSize: 16,
    overlayPadding: 16,
    radius: 'lg',
    borderWidth: 1,
    elevation: 3,
    motionDuration: 'base',
    motionEasing: 'standard',
  }),
  switch: Object.freeze({
    width: 48,
    height: 32,
    padding: 4,
    thumbSize: 24,
    radius: 'full',
    thumbRadius: 'full',
  }),
  tabs: Object.freeze({
    listPadding: 4,
    listGap: 4,
    triggerHeight: 32,
    triggerPaddingX: 12,
    triggerTextSize: 'sm',
    triggerRadius: 'md',
    triggerElevation: 1,
    contentGap: 16,
  }),
  textarea: Object.freeze({
    minHeight: Object.freeze({ sm: 80, md: 80, lg: 80 }),
    paddingX: Object.freeze({ sm: 12, md: 12, lg: 16 }),
    paddingY: Object.freeze({ sm: 8, md: 8, lg: 12 }),
    textSize: Object.freeze({ sm: 'xs', md: 'sm', lg: 'base' }),
    radius: 'md',
  }),
  toast: Object.freeze({
    padding: 16,
    gap: 8,
    titleTextSize: 'sm',
    descriptionTextSize: 'xs',
    radius: 'lg',
    borderWidth: 1,
    elevation: 3,
  }),
  /**
   * Typography defaults — values mirror shadcn/ui's typography preset so a
   * bare `<H1>` lands at the same visual weight readers expect from a Radix
   * site. The verifier asserts each class string in `componentClasses.typography`
   * resolves to these tokens.
   */
  typography: Object.freeze({
    h1: Object.freeze({
      fontSize: '4xl',
      fontWeight: 'extrabold',
      tracking: 'tight',
    }),
    h2: Object.freeze({
      fontSize: '3xl',
      fontWeight: 'semibold',
      tracking: 'tight',
    }),
    h3: Object.freeze({
      fontSize: '2xl',
      fontWeight: 'semibold',
      tracking: 'tight',
    }),
    h4: Object.freeze({
      fontSize: 'xl',
      fontWeight: 'semibold',
      tracking: 'tight',
    }),
  }),
});
