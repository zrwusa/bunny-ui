/**
 * Recipes — Layer 5 of the contract stack.
 *
 * A recipe is the governed visual expression of a component beyond global
 * token lookup: heights, paddings, radii, gap, icon sizes, state treatment,
 * variant treatment. Recipes consume scale-bridge keys (so every value is
 * provably reachable as a literal Tailwind class) and are cross-checked
 * against `componentContracts` by the verifier.
 *
 * One file per component family. The aggregate `componentRecipes` map is the
 * runtime entry point a component imports to read its own visual contract.
 */

import { type AvatarRecipe, avatarRecipe } from './avatar';
import { type BadgeRecipe, badgeRecipe } from './badge';
import { type BottomNavigationRecipe, bottomNavigationRecipe } from './bottom-navigation';
import { type ButtonRecipe, buttonRecipe } from './button';
import { type CardRecipe, cardRecipe } from './card';
import { type CheckboxRecipe, checkboxRecipe } from './checkbox';
import { type DialogRecipe, dialogRecipe } from './dialog';
import { type FieldRecipe, fieldRecipe } from './field';
import {
  type FloatingActionButtonRecipe,
  floatingActionButtonRecipe,
} from './floating-action-button';
import { type InputRecipe, inputRecipe } from './input';
import { type ListItemRecipe, listItemRecipe } from './list-item';
import { type NavigationHeaderRecipe, navigationHeaderRecipe } from './navigation-header';
import { type RadioGroupRecipe, radioGroupRecipe } from './radio-group';
import { type SeparatorRecipe, separatorRecipe } from './separator';
import { type SheetRecipe, sheetRecipe } from './sheet';
import { type SliderRecipe, sliderRecipe } from './slider';
import { type SwitchRecipe, switchRecipe } from './switch';
import { type TabsRecipe, tabsRecipe } from './tabs';
import { type TextareaRecipe, textareaRecipe } from './textarea';
import { type ToastRecipe, toastRecipe } from './toast';
import { type TypographyRecipe, typographyRecipe } from './typography';

export const componentRecipes = {
  avatar: avatarRecipe,
  badge: badgeRecipe,
  bottomNavigation: bottomNavigationRecipe,
  button: buttonRecipe,
  card: cardRecipe,
  checkbox: checkboxRecipe,
  dialog: dialogRecipe,
  field: fieldRecipe,
  floatingActionButton: floatingActionButtonRecipe,
  input: inputRecipe,
  listItem: listItemRecipe,
  navigationHeader: navigationHeaderRecipe,
  radioGroup: radioGroupRecipe,
  separator: separatorRecipe,
  sheet: sheetRecipe,
  slider: sliderRecipe,
  switch: switchRecipe,
  tabs: tabsRecipe,
  textarea: textareaRecipe,
  toast: toastRecipe,
  typography: typographyRecipe,
} as const;

export type ComponentRecipes = typeof componentRecipes;

/** Back-compat alias while consumers migrate from componentClasses to componentRecipes. */
export const componentClasses = componentRecipes;
export type ComponentClasses = typeof componentClasses;

export type {
  AvatarRecipe,
  BadgeRecipe,
  BottomNavigationRecipe,
  ButtonRecipe,
  CardRecipe,
  CheckboxRecipe,
  DialogRecipe,
  FieldRecipe,
  FloatingActionButtonRecipe,
  InputRecipe,
  ListItemRecipe,
  NavigationHeaderRecipe,
  RadioGroupRecipe,
  SeparatorRecipe,
  SheetRecipe,
  SliderRecipe,
  SwitchRecipe,
  TabsRecipe,
  TextareaRecipe,
  ToastRecipe,
  TypographyRecipe,
};

export {
  avatarRecipe,
  badgeRecipe,
  bottomNavigationRecipe,
  buttonRecipe,
  cardRecipe,
  checkboxRecipe,
  dialogRecipe,
  fieldRecipe,
  floatingActionButtonRecipe,
  inputRecipe,
  listItemRecipe,
  navigationHeaderRecipe,
  radioGroupRecipe,
  separatorRecipe,
  sheetRecipe,
  sliderRecipe,
  switchRecipe,
  tabsRecipe,
  textareaRecipe,
  toastRecipe,
  typographyRecipe,
};
