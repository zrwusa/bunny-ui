/**
 * Barrel for Bunny-owned native host primitive gateways.
 *
 * These exports wrap React Native host components for className/style
 * governance only. Semantic components such as `Heading` and `Screen` live in
 * `../ui` and are re-exported from the package barrel.
 *
 * `assertGovernedProps` and `__resetGovernedPropsMemory` are exported for
 * the verifier in `scripts/verify-primitives.ts`. They are not part of the
 * package's public surface — consumers should never call them directly.
 */
export {
  View,
  Text,
  Pressable,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Image,
  Modal,
  KeyboardAvoidingView,
} from './primitives';
export {
  assertGovernedProps,
  __resetGovernedPropsMemory,
} from './assert-governed-props';
