/**
 * Component classes — back-compat re-export.
 *
 * The class strings now live in `../recipes/{avatar,button,card,dialog,field,input,textarea,typography}.ts`
 * (Layer 5 of the contract stack). This file used to be the single source of
 * truth; it now forwards to `componentRecipes` so existing imports of
 * `componentClasses` keep working while consumers migrate.
 *
 * New code should import `componentRecipes` from `@bunny-ui/design-tokens`
 * directly. The fields are identical.
 */

import { componentRecipes } from '../recipes';

export const componentClasses = componentRecipes;
export type ComponentClasses = typeof componentClasses;
