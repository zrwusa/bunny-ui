import { componentRecipes } from '@bunny-ui/design-tokens';
import type { TextProps as RNTextProps } from 'react-native';
import { cn } from '../internal/cn';
import { Text as PrimitiveText } from '../primitives';

const typo = componentRecipes.typography.native;

export type HeadingLevel = 1 | 2 | 3 | 4;

export interface HeadingProps extends Omit<RNTextProps, 'style'> {
  /** Visual hierarchy level. Native has no semantic heading element. */
  level: HeadingLevel;
}

const headingDefaultClass: Record<HeadingLevel, string> = {
  1: typo.h1,
  2: typo.h2,
  3: typo.h3,
  4: typo.h4,
};

export function Heading({ level, className, ...props }: HeadingProps) {
  return <PrimitiveText className={cn(headingDefaultClass[level], className)} {...props} />;
}

Heading.displayName = 'Heading';
