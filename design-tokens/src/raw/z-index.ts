/**
 * Z-index scale. Named stacking layers — never pick an arbitrary number in
 * component code, always pull from here.
 *
 * Order (ascending):
 *  base      — default flow
 *  dropdown  — menus, selects, autocomplete
 *  sticky    — sticky headers / sidebars
 *  overlay   — full-screen dimming backdrops
 *  modal     — dialog surfaces on top of overlays
 *  popover   — transient popovers / hover cards
 *  toast     — ephemeral status messages
 *  tooltip   — hover tips (always on top)
 */
export const zIndex = {
  hidden: -1,
  base: 0,
  dropdown: 1000,
  sticky: 1100,
  overlay: 1200,
  modal: 1300,
  popover: 1400,
  toast: 1500,
  tooltip: 1600,
} as const;

export type ZIndexKey = keyof typeof zIndex;
