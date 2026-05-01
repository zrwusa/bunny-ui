/**
 * Typography recipe — Layer 5 of the contract stack.
 *
 * Departure from one-class-per-leaf: typography defaults are *compounds* by
 * design (anchor offset + size + weight + tracking + web-only niceties like
 * `text-balance`, `border-b`, descendant rules). Splitting them into atomic
 * fields would force the primitive layer to concatenate four properties for
 * a baseline that everyone wants unchanged.
 *
 * The verifier still polices the *governable subset* (size / weight /
 * tracking) by parsing the full string. Extras like `scroll-m-20` and
 * `text-balance` ride along as honest white-listed literals.
 *
 * Web vs native split: NativeWind 5 doesn't support arbitrary descendant /
 * pseudo-class selectors (`[&:not(:first-child)]:mt-6`) and `text-balance` is
 * a CSS-only concept. The native sub-tree drops those niceties but keeps the
 * same size/weight/tracking trio so a `<H1>` lands at the same visual weight
 * on both platforms.
 */

export const typographyRecipe = {
  web: {
    h1: 'scroll-m-20 text-4xl font-extrabold tracking-tight text-balance',
    h2: 'scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight first:mt-0',
    h3: 'scroll-m-20 text-2xl font-semibold tracking-tight',
    h4: 'scroll-m-20 text-xl font-semibold tracking-tight',
    p: 'leading-7 [&:not(:first-child)]:mt-6',
  },
  native: {
    h1: 'text-4xl font-extrabold tracking-tight',
    h2: 'text-3xl font-semibold tracking-tight',
    h3: 'text-2xl font-semibold tracking-tight',
    h4: 'text-xl font-semibold tracking-tight',
  },
} as const;

export type TypographyRecipe = typeof typographyRecipe;
