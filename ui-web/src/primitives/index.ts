/**
 * Barrel for the primitive gateway. The package barrel re-exports from here,
 * so `import { Div, Heading, Page } from '@bunny-ui/ui-web'` is the public path.
 *
 * Heading note: there is a single `Heading` primitive with a `level` prop
 * (per the architecture spec §5.4) — no individual `H1`…`H6` exports.
 *
 * `assertGovernedProps` and `__resetGovernedPropsMemory` are exported for
 * the verifier in `scripts/verify-primitives.ts`. They are not part of the
 * package's public surface — consumers should never call them directly.
 */
export {
  Div,
  Span,
  P,
  Heading,
  type HeadingProps,
  Page,
  Header,
  Footer,
  Main,
  Section,
  Article,
  Nav,
  Aside,
} from './primitives';
export {
  assertGovernedProps,
  __resetGovernedPropsMemory,
} from './assert-governed-props';
