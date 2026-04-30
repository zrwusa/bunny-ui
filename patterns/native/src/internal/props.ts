import type { ReactNode } from 'react';
import type { PressableProps, TextProps, ViewProps } from 'react-native';

export type PatternViewAllowedProps = Pick<
  ViewProps,
  'accessibilityLabel' | 'accessibilityRole' | 'accessible' | 'style' | 'testID'
> & {
  children?: ReactNode;
  className?: string;
};

export type PatternPressableAllowedProps = Pick<
  PressableProps,
  | 'accessibilityLabel'
  | 'accessibilityRole'
  | 'accessibilityState'
  | 'accessible'
  | 'hitSlop'
  | 'onLongPress'
  | 'onPress'
  | 'onPressIn'
  | 'onPressOut'
  | 'style'
  | 'testID'
> & {
  children?: ReactNode;
  className?: string;
};

export type PatternTextAllowedProps = Pick<
  TextProps,
  'accessibilityLabel' | 'accessible' | 'ellipsizeMode' | 'numberOfLines' | 'testID'
> & {
  children?: ReactNode;
  className?: string;
};
