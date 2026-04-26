/**
 * Prints a human-readable contrast report for every role pair in every
 * brand×mode cell. Not part of codegen — run this ad-hoc to audit.
 *
 *   pnpm --filter @bunny-ui/design-tokens tsx scripts/report-contrast.ts
 */

import { brandNames } from '../src/raw/palettes';
import { largeContrastPairs, strictContrastPairs } from '../src/semantic';
import { modeNames, themes } from '../src/themes';
import { WCAG_AA_LARGE, WCAG_AA_NORMAL, contrastRatio } from './contrast';

function status(ratio: number, threshold: number): string {
  return ratio >= threshold ? 'PASS' : 'FAIL';
}

for (const brand of brandNames) {
  for (const mode of modeNames) {
    const cell = themes[brand][mode].colors;
    console.log(`\n# ${brand} / ${mode}`);
    console.log(`  tier=strict (≥ ${WCAG_AA_NORMAL}:1)`);
    for (const [bg, fg] of strictContrastPairs) {
      const r = contrastRatio(cell[bg], cell[fg]);
      console.log(
        `    ${status(r, WCAG_AA_NORMAL)}  ${bg.padEnd(12)} vs ${fg.padEnd(22)} ${r.toFixed(2)}:1`
      );
    }
    console.log(`  tier=large  (≥ ${WCAG_AA_LARGE}:1)`);
    for (const [bg, fg] of largeContrastPairs) {
      const r = contrastRatio(cell[bg], cell[fg]);
      console.log(
        `    ${status(r, WCAG_AA_LARGE)}  ${bg.padEnd(12)} vs ${fg.padEnd(22)} ${r.toFixed(2)}:1`
      );
    }
  }
}
