/**
 * Bottom navigation recipe — governed visual expression for app shell tab bars.
 *
 * This does not own router behavior or color semantics. Apps wire their own
 * navigation infrastructure, consume this recipe for structure/metrics, and
 * resolve colors through `componentSemantics.bottomNavigation` + the active
 * Bunny UI theme cell.
 */
export const bottomNavigationRecipe = {
  barBaseHeight: 70,
  barBorderWidth: 0,
  activeIndicatorWidth: 36,
  activeIndicatorHeight: 3,
  activeIndicatorTopOffset: -8,
  paddingTop: 8,
  safeAreaPaddingFloor: 12,
  scrollContentInset: 120,
  iconSize: 22,
  iconBottomMargin: 3,
  itemMinWidth: 76,
  labelFontSize: 10,
  labelLineHeight: 13,
  activeLabelFontWeight: '600',
  inactiveLabelFontWeight: '400',
  activeStrokeWidth: 2,
  inactiveStrokeWidth: 1.5,
} as const;

export type BottomNavigationRecipe = typeof bottomNavigationRecipe;
