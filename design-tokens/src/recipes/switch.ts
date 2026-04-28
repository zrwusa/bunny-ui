/** Governed Switch recipe — binary setting control. */
export const switchRecipe = {
  width: 'w-10',
  height: 'h-6',
  padding: 'p-0.5',
  thumbSize: 'size-5',
  radius: 'rounded-full',
  thumbRadius: 'rounded-full',
} as const;

export type SwitchRecipe = typeof switchRecipe;
