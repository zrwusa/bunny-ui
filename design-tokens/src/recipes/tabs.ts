/**
 * Tabs recipe — Layer 5 of the contract stack.
 *
 * Tabs is the MVP complex-interaction proof point. It governs the list,
 * trigger, and content rhythm while leaving panel contents to app/product UI.
 */

export const tabsRecipe = {
  listPadding: 'p-1',
  listGap: 'gap-1',
  triggerHeight: 'h-8',
  triggerPaddingX: 'px-3',
  triggerText: 'text-sm',
  triggerRadius: 'rounded-md',
  triggerShadow: 'shadow-1',
  contentGap: 'gap-4',
} as const;

export type TabsRecipe = typeof tabsRecipe;
