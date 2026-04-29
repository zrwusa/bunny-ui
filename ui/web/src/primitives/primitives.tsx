/**
 * bunny-ui-web primitive gateway — drop-in replacements for the most-used
 * HTML tags. Switching `<div>` → `<Div>` (or using `<Heading level={…}>`,
 * etc.) gains three things and nothing else:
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
 * `<Heading level={1..4}>` and `<P>` ship with shadcn/ui-equivalent defaults
 * (`text-4xl font-extrabold tracking-tight …`) sourced from the typography
 * recipe (`componentRecipes.typography.web`). Levels 5 and 6 stay bare — they
 * are valid HTML semantics, but the design system declines to define a
 * default visual rhythm for headings beyond H4 (shadcn does the same).
 *
 * Layout primitive
 * ----------------
 * `<Page>` is the canonical page surface — semantic `<main>` with a baseline
 * `min-h-screen bg-background text-foreground` so an app just wraps content
 * and gets a full-height themed surface. It's the web counterpart of
 * `<Screen>` on native.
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
import { componentRecipes } from '@bunny-ui/design-tokens';
import { type ComponentProps, type JSX, createElement } from 'react';
import { cn } from '../internal/cn';
import { assertGovernedProps } from './assert-governed-props';

const isDev = process.env.NODE_ENV !== 'production';

/**
 * Factory: turn an HTML tag into a governed primitive component.
 *
 * The component is generic in the tag, so `<Div>` types its `ref` as
 * `HTMLDivElement` and `<Heading>` (using h1) as `HTMLHeadingElement` — no
 * manual wiring. React 19's ref-as-prop convention means we don't need
 * `forwardRef`.
 *
 * Optional `defaultClassName` is the per-tag baseline (e.g. typography
 * defaults). Passed *first* into `cn()` so consumer classes override it via
 * twMerge: `<Heading level={1} className="text-2xl">` correctly downsizes
 * the default `text-4xl`.
 */
function createPrimitive<Tag extends keyof JSX.IntrinsicElements>(
  tag: Tag,
  defaultClassName?: string,
  bunnyName?: string
) {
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
    // cn() handles undefined inputs and runs twMerge — defaultClassName first
    // so the consumer's className wins on conflicts.
    const merged = defaultClassName || userClass ? cn(defaultClassName, userClass) : undefined;
    // `data-bunny` is a *default*: spread `rest` after it so user-supplied
    // `data-bunny` (e.g. for a different testing hook) wins. `className` is
    // applied last because it's the cn-resolved version of the user's input.
    return createElement(tag, {
      'data-bunny': dataBunny,
      ...rest,
      className: merged && merged.length > 0 ? merged : undefined,
    } as ComponentProps<Tag>);
  }

  Primitive.displayName = `bunny.${dataBunny}`;
  return Primitive;
}

const typo = componentRecipes.typography.web;

// ── Block & inline ──────────────────────────────────────────────────────
export const Div = createPrimitive('div');
export const Span = createPrimitive('span');
export const P = createPrimitive('p', typo.p);

// ── Headings ────────────────────────────────────────────────────────────
/**
 * `<Heading level={1..6}>` — the canonical heading primitive. The `level`
 * prop selects both the rendered tag (`h{level}`) and the default class from
 * the typography recipe (levels 1–4). Levels 5 and 6 render bare `<h5>` /
 * `<h6>` — the design system intentionally does not ship defaults beyond H4
 * (parity with shadcn/ui).
 *
 * Why a single primitive instead of separate `<H1>` … `<H6>` exports:
 * `docs/architecture/ui-system-architecture/ui-system-architecture.md` §5.4
 * specifies `Heading` as the single primitive name. Having one prop-driven
 * component makes it obvious that level is a *semantic* choice — pages
 * decide their own outline rather than reaching for a different import.
 */
type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
type HeadingTag = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

export interface HeadingProps extends ComponentProps<'h1'> {
  /** Document outline level. Maps to `<h1>`–`<h6>`. Required — pick deliberately. */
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
  const tag = `h${level}` as HeadingTag;
  const defaultClassName = headingDefaultClass[level];
  if (isDev) {
    const restWithStyle = rest as { style?: unknown };
    assertGovernedProps(tag, {
      className: typeof className === 'string' ? className : undefined,
      style: restWithStyle.style,
    });
  }
  const userClass = typeof className === 'string' ? className : undefined;
  const merged = defaultClassName || userClass ? cn(defaultClassName, userClass) : undefined;
  return createElement(tag, {
    'data-bunny': 'heading',
    ...rest,
    className: merged && merged.length > 0 ? merged : undefined,
  } as ComponentProps<HeadingTag>);
}
Heading.displayName = 'bunny.heading';

// ── Page landmarks ──────────────────────────────────────────────────────
/**
 * `<Page>` — full-height themed page surface. Renders semantic `<main>` with
 * `min-h-screen bg-background text-foreground` baseline. Web counterpart of
 * `<Screen>` on native.
 *
 * The default classes are the page baseline every screen wants (full-height
 * fill + theme background + theme text colour). Apps override via twMerge
 * (e.g. `<Page className="bg-card">` swaps the surface).
 */
export const Page = createPrimitive('main', 'min-h-screen bg-background text-foreground', 'page');

export const Header = createPrimitive('header');
export const Footer = createPrimitive('footer');
export const Main = createPrimitive('main');
export const Section = createPrimitive('section');
export const Article = createPrimitive('article');
export const Nav = createPrimitive('nav');
export const Aside = createPrimitive('aside');
