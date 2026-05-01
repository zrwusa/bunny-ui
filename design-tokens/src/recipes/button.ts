/**
 * Button recipe — Layer 5 of the contract stack.
 *
 * Class strings here are cross-checked against `componentContracts.button` by
 * `scripts/verify.ts`. The `iconChild` field is web-only — NativeWind 5 does
 * not support arbitrary descendant selectors, so native components don't
 * consume it.
 */

export const buttonRecipe = {
  height: {
    sm: 'h-10',
    md: 'h-12',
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
  iconButton: 'size-12',
  gap: 'gap-2',
  radius: 'rounded-md',
} as const;

export type ButtonRecipe = typeof buttonRecipe;
