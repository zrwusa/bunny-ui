/**
 * Component classes — the *string* source of truth for Tailwind output.
 *
 * Components import these strings instead of writing classes inline. The
 * verifier proves each string here matches the corresponding px / key value
 * in `component-contracts.ts`, so a developer cannot "fix a small thing"
 * by editing one file without the other.
 *
 * Why this file exists separately from the contract
 * -------------------------------------------------
 * Two reasons, both about Tailwind's content scanner:
 *
 * 1. **Scannability.** Tailwind v4 walks `@source` files and extracts
 *    candidate tokens with a regex. It only sees *literal strings* — it
 *    cannot follow imports, evaluate expressions, or consume the px numbers
 *    in the contract. So the literal `'size-8'` must appear *somewhere* in
 *    a scanned file. Putting them all here means apps add one `@source`
 *    glob to pick up every governed class.
 *
 * 2. **Single point of authorship.** Components consume `componentClasses`
 *    via property access. Variants and conditionals branch over the same
 *    object. A grep for `'size-8'` returns this file, not eight component
 *    files. That makes class drift — the original concern — impossible:
 *    you can't accidentally type `'size-9'` because there is no
 *    `componentClasses.avatar.size.sm = 'size-9'` to type into.
 *
 * Style note
 * ----------
 * Every value here is a *single class* (one utility), not a space-joined
 * compound. Compounds are assembled at the component layer. That keeps the
 * verifier's class→px parser deterministic and makes diffs readable.
 */

export const componentClasses = {
  avatar: {
    /** `size-N` — square; produces both `width` and `height` in Tailwind v4 + NativeWind 5. */
    size: {
      sm: 'size-8',
      md: 'size-10',
      lg: 'size-12',
      xl: 'size-16',
    },
    text: {
      sm: 'text-xs',
      md: 'text-sm',
      lg: 'text-base',
      xl: 'text-lg',
    },
    radius: 'rounded-full',
  },
  button: {
    height: {
      sm: 'h-8',
      md: 'h-10',
      lg: 'h-12',
    },
    paddingX: {
      sm: 'px-3',
      md: 'px-4',
      lg: 'px-6',
    },
    text: {
      sm: 'text-xs',
      md: 'text-sm',
      lg: 'text-base',
    },
    /** Inline-icon size as a standalone class — used directly on `<svg>` elements. */
    icon: 'size-4',
    /**
     * Inline-icon size as a *descendant selector*, web-only. Tailwind's content
     * scanner can't follow template interpolation (`[&_svg]:${...}`), so this
     * compound class lives here as a single literal string so it gets emitted
     * verbatim. NativeWind doesn't support arbitrary descendant selectors, so
     * native components don't use this field.
     */
    iconChild: '[&_svg]:size-4',
    /** Icon-only button square size. */
    iconButton: 'size-10',
    gap: 'gap-2',
    radius: 'rounded-md',
  },
  dialog: {
    contentMaxWidth: 'max-w-lg',
    contentPadding: 'p-6',
    contentGap: 'gap-4',
    headerGap: 'gap-1.5',
    footerGap: 'gap-2',
    closeButtonSize: 'size-8',
    closeIconSize: 'size-4',
    overlayPadding: 'p-4',
    radius: 'rounded-lg',
  },
  /**
   * Typography defaults — port of shadcn/ui's heading/paragraph styles.
   *
   * Departure from the rest of this file: every other entry is a *single*
   * class. Typography is the one place compounds make sense, because the
   * default visual is a recipe: anchor offset + size + weight + tracking
   * (+ web-only niceties like `text-balance`, `border-b`, descendant rules).
   * Splitting them into atomic fields would force the primitive layer to
   * concatenate three or four properties for a baseline that everyone wants
   * unchanged. The verifier still polices the *governable subset*
   * (size / weight / tracking) by parsing the full string — extras like
   * `scroll-m-20` and `text-balance` ride along as honest white-listed
   * literals.
   *
   * Web vs native: NativeWind doesn't support arbitrary descendant /
   * pseudo-class selectors (`[&:not(:first-child)]:mt-6`) and `text-balance`
   * is a CSS-only concept. The native sub-tree drops those niceties but
   * keeps the same size/weight/tracking trio, so a `<H1>` lands at the same
   * visual weight on both platforms.
   */
  typography: {
    web: {
      h1: 'scroll-m-20 text-4xl font-extrabold tracking-tight text-balance',
      h2: 'scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight first:mt-0',
      h3: 'scroll-m-20 text-2xl font-semibold tracking-tight',
      h4: 'scroll-m-20 text-xl font-semibold tracking-tight',
      p: 'leading-7 [&:not(:first-child)]:mt-6',
    },
    native: {
      h1: 'text-4xl font-extrabold tracking-tight',
      h2: 'text-3xl font-semibold tracking-tight',
      h3: 'text-2xl font-semibold tracking-tight',
      h4: 'text-xl font-semibold tracking-tight',
    },
  },
} as const;

export type ComponentClasses = typeof componentClasses;
