import { calmPalette } from './calm';
import { dangerPalette } from './danger';
import { defaultPalette } from './default';
import { vibrantPalette } from './vibrant';

export const brandNames = ['default', 'calm', 'vibrant'] as const;
export type BrandName = (typeof brandNames)[number];

/**
 * Brand-keyed palettes. Each brand provides `neutral` + `accent` scales.
 * `danger` is brand-invariant (shared across all brands).
 */
export const brandPalettes = {
  default: defaultPalette,
  calm: calmPalette,
  vibrant: vibrantPalette,
} as const;

export { dangerPalette };

export type BrandPalette = (typeof brandPalettes)[BrandName];
