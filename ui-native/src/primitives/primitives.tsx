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
 * `<Heading level={1..4}>` is a Text-based primitive that ships the
 * NativeWind-compatible subset of shadcn/ui's typography defaults
 * (`text-4xl font-extrabold tracking-tight` etc.) — sourced from
 * `componentRecipes.typography.native` and verified against
 * `componentContracts.typography`. Web-only niceties (`text-balance`,
 * `border-b`, `[&:not(:first-child)]:mt-6`) drop out — NativeWind doesn't
 * support them, and emitting them would break the dev scanner.
 *
 * RN has no native heading semantic, so `<Heading level={…}>` is purely a
 * *visual default*. Levels 5 and 6 render as bare Text (no default class) —
 * the design system intentionally does not ship defaults beyond H4 (parity
 * with shadcn/ui and ui-web).
 *
 * Layout primitive
 * ----------------
 * `<Screen>` is the canonical screen surface — `<View>` with a baseline
 * `flex-1 bg-background` so an app just wraps its content and gets a
 * full-height themed root. It's the native counterpart of `<Page>` on web.
 *
 * Why this list (View, Text, Pressable, ScrollView, Heading, Screen)
 * ------------------------------------------------------------------
 * The first four are the most-used RN primitives where developers reach for
 * raw className and inline style. Image/TextInput/FlatList/etc. have richer
 * prop surfaces with platform quirks worth wrapping deliberately as named
 * components, not as bare gateways. `Heading` and `Screen` mirror web's
 * `Heading` / `Page` so cross-platform code reads the same on both sides.
 */
import { componentRecipes } from '@bunny-ui/design-tokens';
import { type ComponentType, createElement } from 'react';
import {
  type ImageProps,
  type KeyboardAvoidingViewProps,
  type ModalProps,
  type PressableProps,
  Image as RNImage,
  KeyboardAvoidingView as RNKeyboardAvoidingView,
  Modal as RNModal,
  Pressable as RNPressable,
  ScrollView as RNScrollView,
  Text as RNText,
  TextInput as RNTextInput,
  TouchableOpacity as RNTouchableOpacity,
  View as RNView,
  type ScrollViewProps,
  type TextInputProps,
  type TextProps,
  type TouchableOpacityProps,
  type ViewProps,
} from 'react-native';
import { cn } from '../internal/cn';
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
  contentContainerClassName?: string;
  style?: unknown;
  ref?: unknown;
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
  function Primitive({ className, ...rest }: P & { ref?: unknown }) {
    if (isDev) {
      const restWithGovernedProps = rest as {
        contentContainerClassName?: unknown;
        style?: unknown;
      };
      assertGovernedProps(tag, {
        className: typeof className === 'string' ? className : undefined,
        style: restWithGovernedProps.style,
      });
      if (typeof restWithGovernedProps.contentContainerClassName === 'string') {
        assertGovernedProps(`${tag}.contentContainer`, {
          className: restWithGovernedProps.contentContainerClassName,
        });
      }
    }
    const userClass = typeof className === 'string' ? className : undefined;
    const merged = defaultClassName || userClass ? cn(defaultClassName, userClass) : undefined;
    const props = {
      ...(rest as unknown as P),
      className: merged && merged.length > 0 ? merged : undefined,
    };
    return createElement(Base, props);
  }
  Primitive.displayName = `bunny.${tag}`;
  return Primitive;
}

const typo = componentRecipes.typography.native;

export const View = createPrimitive<ViewProps>('View', RNView);
export const Text = createPrimitive<TextProps>('Text', RNText);
export const Pressable = createPrimitive<PressableProps>('Pressable', RNPressable);
export const TouchableOpacity = createPrimitive<TouchableOpacityProps>(
  'TouchableOpacity',
  RNTouchableOpacity
);
export const ScrollView = createPrimitive<ScrollViewProps>('ScrollView', RNScrollView);
export const TextInput = createPrimitive<TextInputProps>('TextInput', RNTextInput);
export const Image = createPrimitive<ImageProps>('Image', RNImage);
export const Modal = createPrimitive<ModalProps>('Modal', RNModal);
export const KeyboardAvoidingView = createPrimitive<KeyboardAvoidingViewProps>(
  'KeyboardAvoidingView',
  RNKeyboardAvoidingView
);

// ── Heading (Text-based, visual defaults only) ──────────────────────────
/**
 * `<Heading level={1..6}>` — the canonical heading primitive. Renders a
 * governed `<Text>` with the typography recipe class for levels 1–4. Levels
 * 5 and 6 render bare Text — the design system intentionally does not ship
 * defaults beyond H4 (parity with shadcn/ui and ui-web).
 *
 * Why a single primitive instead of separate `<H1>` … `<H4>` exports:
 * `docs/architecture/ui-system-architecture/ui-system-architecture.md` §5.4
 * specifies `Heading` as the single primitive name across web and native.
 * RN has no native heading semantic, so `level` here is *purely visual*, but
 * keeping the name in lockstep with web means cross-platform code reads the
 * same on both sides.
 */
type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

export interface HeadingProps extends TextProps {
  /** Visual rhythm level. Maps to typography recipe h1–h4; 5 & 6 are bare. */
  level: HeadingLevel;
}

const headingDefaultClass: Record<HeadingLevel, string | undefined> = {
  1: typo.h1,
  2: typo.h2,
  3: typo.h3,
  4: typo.h4,
  5: undefined,
  6: undefined,
};

export function Heading({ level, className, ...rest }: HeadingProps) {
  const defaultClassName = headingDefaultClass[level];
  if (isDev) {
    const restWithStyle = rest as { style?: unknown };
    assertGovernedProps('Heading', {
      className: typeof className === 'string' ? className : undefined,
      style: restWithStyle.style,
    });
  }
  const userClass = typeof className === 'string' ? className : undefined;
  const merged = defaultClassName || userClass ? cn(defaultClassName, userClass) : undefined;
  return createElement(RNText, {
    ...rest,
    className: merged && merged.length > 0 ? merged : undefined,
  });
}
Heading.displayName = 'bunny.Heading';

// ── Screen landmark ─────────────────────────────────────────────────────
/**
 * `<Screen>` — full-height themed screen surface. Renders a governed `<View>`
 * with `flex-1 bg-background` baseline. Native counterpart of `<Page>` on web.
 *
 * The default classes are the screen baseline every screen wants (full-height
 * fill + theme background). Apps override via twMerge (e.g.
 * `<Screen className="bg-card">` swaps the surface).
 */
export const Screen = createPrimitive<ViewProps>('Screen', RNView, 'flex-1 bg-background');
