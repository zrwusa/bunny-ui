/**
 * @bunny-ui/patterns-web — reusable application patterns composed from
 * @bunny-ui/ui-web host primitives and governed components. Sub-folders match
 * the taxonomy in `docs/architecture/ui-system-architecture/`:
 *
 *   patterns/    — generic application patterns (HeroBanner, FeatureTile, …)
 *   forms/       — labelled inputs, validation rows
 *   navigation/  — top bars, side nav, breadcrumb, pagination
 *   feedback/    — empty/error states, toast queues, confirmation flows
 *   commerce/    — pricing cards, checkout summary, plan selectors
 *   auth/        — sign-in panels, profile summaries, account frames
 *
 * Currently empty — all sub-folders are reserved for future composites that
 * remain governed by the shared theme contract.
 */
export * from './patterns';
export * from './forms';
export * from './navigation';
export * from './feedback';
export * from './commerce';
export * from './auth';
