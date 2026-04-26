/**
 * bunny-ui-web primitive gateway — drop-in replacements for the most-used
 * HTML tags. Switching `<div>` → `<Div>` (or `<h1>` → `<H1>`, etc.) gains
 * three things and nothing else:
 *
 *   1. Dev-mode governance scan — flags arbitrary-value classes, hex colors,
 *      raw Tailwind palette names, and inline-`style` overrides on governed
 *      CSS keys. See `./assert-governed-props.ts` for the full ruleset.
 *   2. `cn()` on `className` — twMerge resolves duplicate utilities so a
 *      consumer can layer classes without worrying about Tailwind specificity.
 *   3. `data-bunny="<tag>"` attribute — hook for E2E selectors, devtools, and
 *      future CSS targeting. User-supplied `data-bunny` wins.
 *
 * Typography defaults
 * -------------------
 * `<H1>`–`<H4>` and `<P>` ship with shadcn/ui-equivalent defaults
 * (`text-4xl font-extrabold tracking-tight …`). The class string lives in
 * `componentClasses.typography.web` and is verified against
 * `componentContracts.typography` at build time. User `className` is merged
 * via `cn()` — twMerge ensures the consumer wins on any conflicting
 * utility (e.g. passing `text-2xl` overrides the default `text-4xl`).
 *
 * Non-goals (deliberately):
 *   • No new variants/props. The primitive's prop surface IS the HTML
 *     element's prop surface; no `as`, no `variant`, no `size`. Anything
 *     fancier should be a *named component* (Card, Stack, Heading), not
 *     another knob on Div.
 *
 * Production posture
 * ------------------
 * The dev scanner is gated by `process.env.NODE_ENV !== 'production'`,
 * which every supported bundler (Vite, Webpack, Metro, esbuild) folds at
 * build time. In a production bundle each primitive collapses to
 * `cn(className)` + a `data-bunny` attribute on `createElement(tag, …)` —
 * the scanner is dead-code-eliminated.
 */
import { componentClasses } from '@bunny-ui/design-tokens';
import { type ComponentProps, type JSX, createElement } from 'react';
import { cn } from '../lib/cn';
import { assertGovernedProps } from './assert-governed-props';

const isDev = process.env.NODE_ENV !== 'production';

/**
 * Factory: turn an HTML tag into a governed primitive component.
 *
 * The component is generic in the tag, so `<Div>` types its `ref` as
 * `HTMLDivElement` and `<H1>` as `HTMLHeadingElement` — no manual wiring.
 * React 19's ref-as-prop convention means we don't need `forwardRef`.
 *
 * Optional `defaultClassName` is the per-tag baseline (e.g. typography
 * defaults). Passed *first* into `cn()` so consumer classes override it via
 * twMerge: `<H1 className="text-2xl">` correctly downsizes the default
 * `text-4xl`.
 */
function createPrimitive<Tag extends keyof JSX.IntrinsicElements>(
  tag: Tag,
  defaultClassName?: string
) {
  type Props = ComponentProps<Tag>;

  function Primitive({ className, ...rest }: Props) {
    if (isDev) {
      const restWithStyle = rest as { style?: unknown };
      assertGovernedProps(tag, {
        className: typeof className === 'string' ? className : undefined,
        style: restWithStyle.style,
      });
    }
    const userClass = typeof className === 'string' ? className : undefined;
    // cn() handles undefined inputs and runs twMerge — defaultClassName first
    // so the consumer's className wins on conflicts.
    const merged = defaultClassName || userClass ? cn(defaultClassName, userClass) : undefined;
    // `data-bunny` is a *default*: spread `rest` after it so user-supplied
    // `data-bunny` (e.g. for a different testing hook) wins. `className` is
    // applied last because it's the cn-resolved version of the user's input.
    return createElement(tag, {
      'data-bunny': tag,
      ...rest,
      className: merged && merged.length > 0 ? merged : undefined,
    } as ComponentProps<Tag>);
  }

  Primitive.displayName = `bunny.${tag}`;
  return Primitive;
}

const typo = componentClasses.typography.web;

// ── Block & inline ──────────────────────────────────────────────────────
export const Div = createPrimitive('div');
export const Span = createPrimitive('span');
export const P = createPrimitive('p', typo.p);

// ── Headings ────────────────────────────────────────────────────────────
// H1–H4 carry shadcn-style defaults from componentClasses.typography.web.
// H5 / H6 stay bare — shadcn doesn't define them either, and assigning
// arbitrary values would be drift the verifier can't police.
export const H1 = createPrimitive('h1', typo.h1);
export const H2 = createPrimitive('h2', typo.h2);
export const H3 = createPrimitive('h3', typo.h3);
export const H4 = createPrimitive('h4', typo.h4);
export const H5 = createPrimitive('h5');
export const H6 = createPrimitive('h6');

// ── Page landmarks ──────────────────────────────────────────────────────
export const Header = createPrimitive('header');
export const Footer = createPrimitive('footer');
export const Main = createPrimitive('main');
export const Section = createPrimitive('section');
export const Article = createPrimitive('article');
export const Nav = createPrimitive('nav');
export const Aside = createPrimitive('aside');
