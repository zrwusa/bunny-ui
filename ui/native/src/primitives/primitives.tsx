/**
 * bunny-ui-native host primitive gateway — drop-in replacements for the
 * most-used React Native host components. Switching the import source from
 * `'react-native'` to `'@bunny-ui/ui-native'` gains style governance and
 * nothing else.
 *
 *   import { View, Text } from 'react-native';            // ungoverned
 *   import { View, Text } from '@bunny-ui/ui-native';     // governed host gateway
 *
 * Each host primitive does three things and only three things:
 *   1. Dev-mode governance scan — flags arbitrary-value classes, hex colors,
 *      raw Tailwind palette names, and inline-`style` overrides on governed
 *      keys (the RN-specific list lives in `./assert-governed-props.ts`).
 *   2. `cn()` on `className` — twMerge resolves duplicate utilities.
 *   3. Forward all other props verbatim to the underlying RN component.
 *
 * Non-goals: no new variants, no `as` polymorphism, no typography or layout
 * semantics. The primitive's prop surface is the RN component's prop surface.
 * Governed semantic conveniences such as `Heading` and `Screen` belong in
 * `src/ui`, not in this host gateway layer.
 */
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
 * Minimum prop shape every governed host primitive needs. NativeWind augments
 * RN components with `className?: string`, so this is structurally compatible
 * with the wrapped host props.
 */
interface GovernedProps {
  className?: string;
  contentContainerClassName?: string;
  style?: unknown;
  ref?: unknown;
}

/**
 * Factory: wrap an RN host component in the governance gateway. Generic in the
 * underlying props type so `<View>` types as `ViewProps`, `<Text>` as
 * `TextProps`, etc. — no manual fork per component.
 */
function createPrimitive<P extends GovernedProps>(tag: string, Base: ComponentType<P>) {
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
    const merged = userClass ? cn(userClass) : undefined;
    const props = {
      ...(rest as unknown as P),
      className: merged && merged.length > 0 ? merged : undefined,
    };
    return createElement(Base, props);
  }
  Primitive.displayName = `bunny.${tag}`;
  return Primitive;
}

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
