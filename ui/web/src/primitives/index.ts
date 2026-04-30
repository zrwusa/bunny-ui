/**
 * Barrel for Bunny-owned web host primitive gateways.
 *
 * These exports wrap HTML host elements for className/style governance only.
 * Semantic components such as `Heading` and `Page` live in `../ui` and are
 * re-exported from the package barrel.
 *
 * `assertGovernedProps` and `__resetGovernedPropsMemory` are exported for
 * the verifier in `scripts/verify-primitives.ts`. They are not part of the
 * package's public surface — consumers should never call them directly.
 */
export { Div, Span, P, Header, Footer, Main, Section, Article, Nav, Aside } from './primitives';
export {
  assertGovernedProps,
  __resetGovernedPropsMemory,
} from './assert-governed-props';
