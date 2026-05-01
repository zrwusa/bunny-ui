/**
 * ListItem recipe — governed row pattern for settings, reports, profile, and navigation rows.
 *
 * ListItem is intentionally a row primitive, not a domain component. Product
 * packages can compose icons, badges, switches, and disclosure affordances into
 * it without re-authoring row rhythm in app code.
 */
export const listItemRecipe = {
  minHeight: 'min-h-12',
  paddingX: 'px-4',
  paddingY: 'py-3',
  gap: 'gap-3',
  contentGap: 'gap-1',
  titleText: 'text-sm',
  descriptionText: 'text-xs',
  radius: 'rounded-lg',
  border: 'border',
} as const;

export type ListItemRecipe = typeof listItemRecipe;
