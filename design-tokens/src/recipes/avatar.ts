/**
 * Avatar recipe — Layer 5 of the contract stack.
 *
 * Class strings here are cross-checked against `componentContracts.avatar` by
 * `scripts/verify.ts`. Editing geometry in this file alone is impossible: the
 * verifier requires the px / key value declared by the contract to match.
 *
 * One-class-per-leaf rule: every leaf is a single Tailwind utility, not a
 * compound. Compounds are assembled at the component layer where multiple
 * recipe values are joined.
 */

export const avatarRecipe = {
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
} as const;

export type AvatarRecipe = typeof avatarRecipe;
