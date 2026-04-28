import { calmPalette } from './calm';
import { dangerPalette } from './danger';
import { defaultPalette } from './default';
import { healthCreatorPalette } from './health-creator';
import { intentPalettes } from './intent';
import { vibrantPalette } from './vibrant';

export const brandNames = ['default', 'calm', 'vibrant', 'health-creator'] as const;
export type BrandName = (typeof brandNames)[number];

/**
 * Brand-keyed palettes. Each brand provides `neutral` + `accent` scales.
 * `danger` is brand-invariant (shared across all brands).
 */
export const brandPalettes = {
  default: defaultPalette,
  calm: calmPalette,
  vibrant: vibrantPalette,
  'health-creator': healthCreatorPalette,
} as const;

export { dangerPalette, intentPalettes };

export type BrandPalette = (typeof brandPalettes)[BrandName];
