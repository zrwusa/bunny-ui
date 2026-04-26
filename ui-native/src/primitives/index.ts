/**
 * Barrel for the primitive gateway. The package barrel re-exports from here,
 * so `import { View, Text } from '@bunny-ui/ui-native'` is the public path.
 *
 * `assertGovernedProps` and `__resetGovernedPropsMemory` are exported for
 * the verifier in `scripts/verify-primitives.ts`. They are not part of the
 * package's public surface — consumers should never call them directly.
 */
export { View, Text, Pressable, ScrollView, H1, H2, H3, H4 } from './primitives';
export {
  assertGovernedProps,
  __resetGovernedPropsMemory,
} from './assert-governed-props';
