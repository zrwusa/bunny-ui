import type { ReactNode } from 'react';
import type { ViewProps } from 'react-native';

export type PatternViewAllowedProps = Pick<
  ViewProps,
  'accessibilityLabel' | 'accessibilityRole' | 'accessible' | 'style' | 'testID'
> & {
  children?: ReactNode;
  className?: string;
};
