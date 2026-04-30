/**
 * bunny-ui-web host primitive gateway — drop-in replacements for the most-used
 * HTML tags. Switching `<div>` → `<Div>` gains style governance and nothing
 * else.
 *
 *   1. Dev-mode governance scan — flags arbitrary-value classes, hex colors,
 *      raw Tailwind palette names, and inline-`style` overrides on governed
 *      CSS keys. See `./assert-governed-props.ts` for the full ruleset.
 *   2. `cn()` on `className` — twMerge resolves duplicate utilities so a
 *      consumer can layer classes without worrying about Tailwind specificity.
 *   3. `data-bunny="<tag>"` attribute — hook for E2E selectors, devtools, and
 *      future CSS targeting. User-supplied `data-bunny` wins.
 *
 * Non-goals: no new variants/props, no semantic typography/layout defaults.
 * The primitive's prop surface IS the HTML element's prop surface; no `as`,
 * no `variant`, no `size`, no `level`. Governed semantic components such as
 * `Heading` and `Page` belong in `src/ui`, not in this host gateway layer.
 *
 * Production posture
 * ------------------
 * The dev scanner is gated by `process.env.NODE_ENV !== 'production'`,
 * which every supported bundler (Vite, Webpack, Metro, esbuild) folds at
 * build time. In a production bundle each primitive collapses to
 * `cn(className)` + a `data-bunny` attribute on `createElement(tag, …)` —
 * the scanner is dead-code-eliminated.
 */
import { type ComponentProps, type JSX, createElement } from 'react';
import { cn } from '../internal/cn';
import { assertGovernedProps } from './assert-governed-props';

const isDev = process.env.NODE_ENV !== 'production';

/**
 * Factory: turn an HTML tag into a governed host primitive component.
 */
function createPrimitive<Tag extends keyof JSX.IntrinsicElements>(tag: Tag, bunnyName?: string) {
  type Props = ComponentProps<Tag>;
  const dataBunny = bunnyName ?? tag;

  function Primitive({ className, ...rest }: Props) {
    if (isDev) {
      const restWithStyle = rest as { style?: unknown };
      assertGovernedProps(tag, {
        className: typeof className === 'string' ? className : undefined,
        style: restWithStyle.style,
      });
    }
    const userClass = typeof className === 'string' ? className : undefined;
    const merged = userClass ? cn(userClass) : undefined;
    return createElement(tag, {
      'data-bunny': dataBunny,
      ...rest,
      className: merged && merged.length > 0 ? merged : undefined,
    } as ComponentProps<Tag>);
  }

  Primitive.displayName = `bunny.${dataBunny}`;
  return Primitive;
}

// ── Block & inline ──────────────────────────────────────────────────────
export const Div = createPrimitive('div');
export const Span = createPrimitive('span');
export const P = createPrimitive('p');

// ── Landmarks ───────────────────────────────────────────────────────────
export const Header = createPrimitive('header');
export const Footer = createPrimitive('footer');
export const Main = createPrimitive('main');
export const Section = createPrimitive('section');
export const Article = createPrimitive('article');
export const Nav = createPrimitive('nav');
export const Aside = createPrimitive('aside');
