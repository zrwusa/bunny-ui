/**
 * Field recipe — Layer 5 of the contract stack.
 *
 * Field is the governed form-composition proof point: label, control,
 * description, and error copy share spacing and typography rules instead of
 * every app rebuilding that rhythm locally.
 */

export const fieldRecipe = {
  gap: 'gap-2',
  labelText: 'text-sm',
  helperText: 'text-xs',
  labelGap: 'gap-1',
} as const;

export type FieldRecipe = typeof fieldRecipe;
