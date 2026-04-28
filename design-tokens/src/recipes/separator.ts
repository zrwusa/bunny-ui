/**
 * Separator recipe — Layer 5 of the contract stack.
 *
 * Separator is a governed divider primitive. Thickness stays token-bound so
 * apps do not fall back to ad hoc border or height utilities for common
 * layout separation.
 */

export const separatorRecipe = {
  thickness: 'h-px',
  verticalThickness: 'w-px',
} as const;

export type SeparatorRecipe = typeof separatorRecipe;
