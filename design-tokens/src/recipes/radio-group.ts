/** Governed RadioGroup recipe — single-choice selection control. */
export const radioGroupRecipe = {
  gap: 'gap-3',
  itemSize: 'size-5',
  indicatorSize: 'size-2',
  radius: 'rounded-full',
  border: 'border',
} as const;

export type RadioGroupRecipe = typeof radioGroupRecipe;
