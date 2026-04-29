/** Governed Switch recipe — binary setting control. */
export const switchRecipe = {
  width: 'w-12',
  height: 'h-8',
  padding: 'p-1',
  thumbSize: 'size-6',
  radius: 'rounded-full',
  thumbRadius: 'rounded-full',
} as const;

export type SwitchRecipe = typeof switchRecipe;
