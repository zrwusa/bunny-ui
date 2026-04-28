import type { BaseRole } from './index';

/**
 * Approved semantic foreground/background pairings.
 *
 * Components should not invent foreground colors from arbitrary contrast math at
 * runtime. They should consume these named semantic pairs so brand authors own
 * both the surface and the matching ink color in the theme definition.
 */
export const semanticColorPairs = [
  {
    name: 'page',
    bg: 'background',
    fg: 'foreground',
    contrast: 'normal',
    intent: 'Default page and body text.',
  },
  {
    name: 'card',
    bg: 'card',
    fg: 'card-foreground',
    contrast: 'normal',
    intent: 'Raised and grouped surfaces.',
  },
  {
    name: 'popover',
    bg: 'popover',
    fg: 'popover-foreground',
    contrast: 'normal',
    intent: 'Floating surfaces such as dialogs and menus.',
  },
  {
    name: 'primary',
    bg: 'primary',
    fg: 'primary-foreground',
    contrast: 'normal',
    intent: 'Primary action surfaces and CTA labels.',
  },
  {
    name: 'secondary',
    bg: 'secondary',
    fg: 'secondary-foreground',
    contrast: 'normal',
    intent: 'Secondary action surfaces and labels.',
  },
  {
    name: 'accent',
    bg: 'accent',
    fg: 'accent-foreground',
    contrast: 'normal',
    intent: 'Hover/highlight surfaces and readable text.',
  },
  {
    name: 'destructive',
    bg: 'destructive',
    fg: 'destructive-foreground',
    contrast: 'normal',
    intent: 'Destructive action surfaces and labels.',
  },
  {
    name: 'muted',
    bg: 'muted',
    fg: 'muted-foreground',
    contrast: 'large',
    intent: 'Low-emphasis captions and metadata.',
  },
] as const satisfies ReadonlyArray<{
  readonly name: string;
  readonly bg: BaseRole;
  readonly fg: BaseRole;
  readonly contrast: 'normal' | 'large';
  readonly intent: string;
}>;

export type SemanticColorPair = (typeof semanticColorPairs)[number];

/**
 * Broad-surface foreground roles must feel like brand ink, not hard pure black.
 * The verifier rejects pure-black values for these roles in light mode.
 */
export const softInkForegroundRoles = [
  'foreground',
  'card-foreground',
  'popover-foreground',
  'secondary-foreground',
  'accent-foreground',
] as const satisfies ReadonlyArray<BaseRole>;
