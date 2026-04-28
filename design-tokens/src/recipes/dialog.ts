/**
 * Dialog recipe — Layer 5 of the contract stack.
 *
 * Class strings here are cross-checked against `componentContracts.dialog` by
 * `scripts/verify.ts`. Backdrop opacity is governed by the contract (numeric)
 * and consumed via the `bg-foreground/{alpha}` slash-syntax at the component
 * layer.
 */

export const dialogRecipe = {
  contentMaxWidth: 'max-w-lg',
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

export type DialogRecipe = typeof dialogRecipe;
