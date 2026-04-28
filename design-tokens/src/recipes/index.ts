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
import { type ButtonRecipe, buttonRecipe } from './button';
import { type CardRecipe, cardRecipe } from './card';
import { type CheckboxRecipe, checkboxRecipe } from './checkbox';
import { type DialogRecipe, dialogRecipe } from './dialog';
import { type FieldRecipe, fieldRecipe } from './field';
import { type InputRecipe, inputRecipe } from './input';
import { type ListItemRecipe, listItemRecipe } from './list-item';
import { type RadioGroupRecipe, radioGroupRecipe } from './radio-group';
import { type SeparatorRecipe, separatorRecipe } from './separator';
import { type SheetRecipe, sheetRecipe } from './sheet';
import { type SwitchRecipe, switchRecipe } from './switch';
import { type TabsRecipe, tabsRecipe } from './tabs';
import { type TextareaRecipe, textareaRecipe } from './textarea';
import { type ToastRecipe, toastRecipe } from './toast';
import { type TypographyRecipe, typographyRecipe } from './typography';

export const componentRecipes = {
  avatar: avatarRecipe,
  badge: badgeRecipe,
  button: buttonRecipe,
  card: cardRecipe,
  checkbox: checkboxRecipe,
  dialog: dialogRecipe,
  field: fieldRecipe,
  input: inputRecipe,
  listItem: listItemRecipe,
  radioGroup: radioGroupRecipe,
  separator: separatorRecipe,
  sheet: sheetRecipe,
  switch: switchRecipe,
  tabs: tabsRecipe,
  textarea: textareaRecipe,
  toast: toastRecipe,
  typography: typographyRecipe,
} as const;

export type ComponentRecipes = typeof componentRecipes;

export type {
  AvatarRecipe,
  BadgeRecipe,
  ButtonRecipe,
  CardRecipe,
  CheckboxRecipe,
  DialogRecipe,
  FieldRecipe,
  InputRecipe,
  ListItemRecipe,
  RadioGroupRecipe,
  SeparatorRecipe,
  SheetRecipe,
  SwitchRecipe,
  TabsRecipe,
  TextareaRecipe,
  ToastRecipe,
  TypographyRecipe,
};

export {
  avatarRecipe,
  badgeRecipe,
  buttonRecipe,
  cardRecipe,
  checkboxRecipe,
  dialogRecipe,
  fieldRecipe,
  inputRecipe,
  listItemRecipe,
  radioGroupRecipe,
  separatorRecipe,
  sheetRecipe,
  switchRecipe,
  tabsRecipe,
  textareaRecipe,
  toastRecipe,
  typographyRecipe,
};
