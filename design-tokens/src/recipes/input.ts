/**
 * Input recipe — Layer 5 of the contract stack.
 *
 * The first form-control proof point. The recipe deliberately governs only
 * the reusable geometry and text rhythm; state colors stay in the component
 * semantic layer so brands can later fork input treatment without changing
 * app code.
 */

export const inputRecipe = {
  height: {
    sm: 'h-8',
    md: 'h-10',
    lg: 'h-12',
  },
  paddingX: {
    sm: 'px-3',
    md: 'px-3',
    lg: 'px-4',
  },
  text: {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
  },
  radius: 'rounded-md',
} as const;

export type InputRecipe = typeof inputRecipe;
