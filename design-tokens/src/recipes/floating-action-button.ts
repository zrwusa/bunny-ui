export const floatingActionButtonRecipe = {
  size: 'h-14 w-14',
  radius: 'rounded-full',
  border: 'border border-primary-foreground',
  surface: 'bg-primary',
  shadow: 'shadow-3',
  placement: {
    'bottom-end': 'absolute right-6 bottom-8',
    'bottom-start': 'absolute left-6 bottom-8',
  },
} as const;

export type FloatingActionButtonRecipe = typeof floatingActionButtonRecipe;
