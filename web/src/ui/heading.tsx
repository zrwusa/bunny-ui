import { componentRecipes } from '@bunny-ui/design-tokens';
import { type ComponentProps, createElement } from 'react';
import { cn } from '../internal/cn';
import { assertGovernedProps } from '../primitives/assert-governed-props';

const typo = componentRecipes.typography.web;
const isDev = process.env.NODE_ENV !== 'production';

export type HeadingLevel = 1 | 2 | 3 | 4;
type HeadingTag = 'h1' | 'h2' | 'h3' | 'h4';

export interface HeadingProps extends Omit<ComponentProps<'h1'>, 'style'> {
  /** Document outline level. Maps to `<h1>`–`<h4>`. */
  level: HeadingLevel;
}

const headingDefaultClass: Record<HeadingLevel, string> = {
  1: typo.h1,
  2: typo.h2,
  3: typo.h3,
  4: typo.h4,
};

export function Heading({ level, className, ...rest }: HeadingProps) {
  const tag = `h${level}` as HeadingTag;
  if (isDev) {
    const restWithStyle = rest as { style?: unknown };
    assertGovernedProps(tag, {
      className: typeof className === 'string' ? className : undefined,
      style: restWithStyle.style,
    });
  }
  const userClass = typeof className === 'string' ? className : undefined;
  const merged = cn(headingDefaultClass[level], userClass);
  return createElement(tag, {
    'data-bunny': 'heading',
    ...rest,
    className: merged && merged.length > 0 ? merged : undefined,
  } as ComponentProps<HeadingTag>);
}

Heading.displayName = 'bunny.heading';
