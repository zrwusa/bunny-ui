/** Governed Sheet recipe — mobile-first side/bottom action surface. */
export const sheetRecipe = {
  contentMaxWidth: 'max-w-md',
  contentPadding: 'p-6',
  contentGap: 'gap-4',
  headerGap: 'gap-1.5',
  footerGap: 'gap-2',
  closeButtonSize: 'size-8',
  closeIconSize: 'size-4',
  overlayPadding: 'p-4',
  radius: 'rounded-lg',
  border: 'border',
  shadow: 'shadow-3',
  motionDuration: 'duration-base',
  motionEasing: 'ease-standard',
} as const;

export type SheetRecipe = typeof sheetRecipe;
