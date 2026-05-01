/**
 * NavigationHeader recipe — governed product-level app chrome pattern.
 *
 * This recipe owns the visual structure of the mobile navigation header:
 * chrome surface, safe title rhythm, leading/trailing affordance slots, and
 * centered title stack. App shells own behavior such as routing, drawer state,
 * and which controls occupy the slots.
 */
export const navigationHeaderRecipe = {
  root: 'bg-primary shadow-2',
  bar: 'min-h-14 flex-row items-center justify-between px-6 py-2',
  slot: 'h-10 w-10 items-center justify-center',
  action: 'min-w-10 items-center justify-center p-2',
  content: 'flex-1 items-center justify-center px-2',
  title: 'text-brand-chrome-foreground',
  subtitle: 'text-brand-chrome-foreground',
} as const;

export type NavigationHeaderRecipe = typeof navigationHeaderRecipe;
