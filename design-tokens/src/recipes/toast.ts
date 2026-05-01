/** Governed Toast recipe — transient feedback surface. */
export const toastRecipe = {
  width: 'w-full',
  maxWidth: 'max-w-sm',
  padding: 'p-4',
  gap: 'gap-2',
  titleText: 'text-sm',
  descriptionText: 'text-xs',
  radius: 'rounded-lg',
  border: 'border',
  shadow: 'shadow-3',
} as const;

export type ToastRecipe = typeof toastRecipe;
