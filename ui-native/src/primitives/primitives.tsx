/**
 * bunny-ui-native primitive gateway — drop-in replacements for the most-used
 * React Native components. The intent is identical to ui-web's primitives:
 * switching the import source from `'react-native'` to `'@bunny-ui/ui-native'`
 * gains style governance and nothing else.
 *
 *   import { View, Text } from 'react-native';            // ungoverned
 *   import { View, Text } from '@bunny-ui/ui-native';     // governed
 *
 * Each primitive does three things and only three things:
 *   1. Dev-mode governance scan — flags arbitrary-value classes, hex colors,
 *      raw Tailwind palette names, and inline-`style` overrides on governed
 *      keys (the RN-specific list lives in `./assert-governed-props.ts`).
 *   2. `cn()` on `className` — twMerge resolves duplicate utilities.
 *   3. Forward all other props verbatim to the underlying RN component.
 *
 * Non-goals: no new variants, no `as` polymorphism. The primitive's prop
 * surface is the RN component's prop surface.
 *
 * Typography defaults
 * -------------------
 * `<H1>`–`<H4>` are Text-based primitives that ship the NativeWind-compatible
 * subset of shadcn/ui's typography defaults (`text-4xl font-extrabold
 * tracking-tight` etc.) — sourced from
 * `componentClasses.typography.native` and verified against
 * `componentContracts.typography`. Web-only niceties (`text-balance`,
 * `border-b`, `[&:not(:first-child)]:mt-6`) drop out — NativeWind doesn't
 * support them, and emitting them would break the dev scanner.
 *
 * Why this list (View, Text, Pressable, ScrollView, H1–H4)
 * --------------------------------------------------------
 * The first four are the most-used RN primitives where developers reach for
 * raw className and inline style. Image/TextInput/FlatList/etc. have richer
 * prop surfaces with platform quirks worth wrapping deliberately as named
 * components, not as bare gateways. The headings are typed as RN `Text` so
 * they slot anywhere a Text would — no semantic role distinction in RN
 * (unlike HTML's `<h1>` landmark) means H1–H4 are *purely visual defaults*
 * here. Adding more is mechanical — call `createPrimitive` again.
 */
import { componentClasses } from '@bunny-ui/design-tokens';
import { type ComponentType, createElement } from 'react';
import {
  type PressableProps,
  Pressable as RNPressable,
  ScrollView as RNScrollView,
  Text as RNText,
  View as RNView,
  type ScrollViewProps,
  type TextProps,
  type ViewProps,
} from 'react-native';
import { cn } from '../lib/cn';
import { assertGovernedProps } from './assert-governed-props';

/**
 * Module-local `process` declaration. Metro replaces `process.env.NODE_ENV`
 * at build time, but ui-native's tsconfig restricts `types` to `react` and
 * `react-native`, so TypeScript doesn't ship a global `process`. We declare
 * just the slice we use, scoped to this module — no global pollution, and
 * the literal `process.env.NODE_ENV` expression survives intact for the
 * bundler to fold.
 */
declare const process: { env: { NODE_ENV?: string } };

const isDev = process.env.NODE_ENV !== 'production';

/**
 * Minimum prop shape every governed primitive needs. NativeWind augments RN
 * components with `className?: string`, so this is structurally compatible
 * with `ViewProps`, `TextProps`, `PressableProps`, `ScrollViewProps`.
 */
interface GovernedProps {
  className?: string;
  style?: unknown;
}

/**
 * Factory: wrap an RN component in the governance gateway. Generic in the
 * underlying props type so `<View>` types as `ViewProps`, `<Text>` as
 * `TextProps`, etc. — no manual fork per component.
 *
 * Optional `defaultClassName` is the per-tag baseline (e.g. typography
 * defaults). Passed *first* into `cn()` so consumer classes override via
 * twMerge.
 */
function createPrimitive<P extends GovernedProps>(
  tag: string,
  Base: ComponentType<P>,
  defaultClassName?: string
) {
  function Primitive({ className, ...rest }: P) {
    if (isDev) {
      const restWithStyle = rest as { style?: unknown };
      assertGovernedProps(tag, {
        className: typeof className === 'string' ? className : undefined,
        style: restWithStyle.style,
      });
    }
    const userClass = typeof className === 'string' ? className : undefined;
    const merged = defaultClassName || userClass ? cn(defaultClassName, userClass) : undefined;
    return createElement(Base, {
      ...(rest as unknown as P),
      className: merged && merged.length > 0 ? merged : undefined,
    });
  }
  Primitive.displayName = `bunny.${tag}`;
  return Primitive;
}

const typo = componentClasses.typography.native;

export const View = createPrimitive<ViewProps>('View', RNView);
export const Text = createPrimitive<TextProps>('Text', RNText);
export const Pressable = createPrimitive<PressableProps>('Pressable', RNPressable);
export const ScrollView = createPrimitive<ScrollViewProps>('ScrollView', RNScrollView);

// ── Headings (Text-based, visual defaults only) ─────────────────────────
// RN has no native heading semantic — these are Text components with the
// same default classes their `<H1>` … `<H4>` web counterparts ship. Use
// them when you want the visual rhythm without rewriting the className.
export const H1 = createPrimitive<TextProps>('H1', RNText, typo.h1);
export const H2 = createPrimitive<TextProps>('H2', RNText, typo.h2);
export const H3 = createPrimitive<TextProps>('H3', RNText, typo.h3);
export const H4 = createPrimitive<TextProps>('H4', RNText, typo.h4);
