/** Governed Checkbox recipe — binary selection control. */
export const checkboxRecipe = {
  size: 'size-5',
  iconSize: 'size-3',
  radius: 'rounded-sm',
  border: 'border',
} as const;

export type CheckboxRecipe = typeof checkboxRecipe;
