/**
 * @bunny-ui/web-patterns — reusable application patterns composed from
 * @bunny-ui/web host primitives and governed components.
 *
 * Top-level folders are responsibility buckets and intentionally mirror
 * @bunny-ui/native-patterns:
 *   actions/     — CTA/action groups and floating actions
 *   cards/       — reusable card composites
 *   sections/    — page-section structure and surfaces
 *   forms/       — labelled inputs and validation rows
 *   navigation/  — headers, bars, and navigation chrome
 *   feedback/    — empty/error states, toast queues, confirmation flows
 *   commerce/    — plan, pricing, checkout, and order patterns
 *   auth/        — sign-in/onboarding/account flow patterns
 */
export * from './actions';
export * from './cards';
export * from './forms';
export * from './navigation';
export * from './feedback';
export * from './commerce';
export * from './auth';
