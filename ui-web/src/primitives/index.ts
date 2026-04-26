/**
 * Barrel for the primitive gateway. The package barrel re-exports from here,
 * so `import { Div, H1 } from '@bunny-ui/ui-web'` is the public path.
 *
 * `assertGovernedProps` and `__resetGovernedPropsMemory` are exported for
 * the verifier in `scripts/verify-primitives.ts`. They are not part of the
 * package's public surface — consumers should never call them directly.
 */
export {
  Div,
  Span,
  P,
  H1,
  H2,
  H3,
  H4,
  H5,
  H6,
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
