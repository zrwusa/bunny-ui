/**
 * Badge recipe — Layer 5 of the contract stack.
 *
 * Badge covers compact status and metadata expression. It is intentionally
 * small, but still governed: height, padding, gap, radius, and text size all
 * round-trip through the contract verifier.
 */

export const badgeRecipe = {
  height: 'h-6',
  paddingX: 'px-2',
  gap: 'gap-1',
  text: 'text-xs',
  radius: 'rounded-full',
} as const;

export type BadgeRecipe = typeof badgeRecipe;
