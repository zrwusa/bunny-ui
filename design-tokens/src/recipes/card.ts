/**
 * Card recipe — Layer 5 of the contract stack.
 *
 * Card is the first governed container/surface proof point. It keeps surface
 * language centralized so app code can compose panels without re-inventing
 * background, border, radius, padding, elevation, or section spacing locally.
 */

export const cardRecipe = {
  padding: {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  },
  gap: 'gap-4',
  headerGap: 'gap-1.5',
  footerGap: 'gap-2',
  border: 'border',
  shadow: 'shadow-1',
  radius: 'rounded-lg',
} as const;

export type CardRecipe = typeof cardRecipe;
