import { expect, test } from '@playwright/test';

/**
 * Visual regression matrix — covers all 6 brand × mode cells on the bunny-ui
 * web demo. Each cell takes one full-page screenshot and one Dialog screenshot
 * (so the floating popover surface is also gated against drift).
 *
 * Run from the demo dir:
 *   pnpm test:e2e               # check against committed baselines
 *   pnpm test:e2e:update        # re-record baselines (do this when tokens
 *                               # change intentionally)
 */

const brands = ['default', 'calm', 'vibrant'] as const;
const modes = ['light', 'dark'] as const;

for (const brand of brands) {
  for (const mode of modes) {
    test(`matrix: ${brand} / ${mode}`, async ({ page }) => {
      await page.goto('/');

      // Toolbar testIds are stable: `toolbar-brand-<brand>` / `toolbar-mode-<mode>`.
      await page.getByTestId(`toolbar-brand-${brand}`).click();
      await page.getByTestId(`toolbar-mode-${mode}`).click();

      // Make sure web fonts have settled before snapshotting — the brands ship
      // different heading families and a font-swap mid-screenshot would
      // produce noisy diffs.
      await page.evaluate(async () => {
        await document.fonts.ready;
      });

      // Sanity: the data-brand attribute must reflect the toolbar choice.
      const dataBrand = await page.evaluate(() =>
        document.documentElement.getAttribute('data-brand')
      );
      const dataDark = await page.evaluate(() =>
        document.documentElement.classList.contains('dark')
      );
      expect(dataBrand).toBe(brand === 'default' ? null : brand);
      expect(dataDark).toBe(mode === 'dark');

      // Page-level snapshot.
      await expect(page).toHaveScreenshot(`page-${brand}-${mode}.png`, {
        fullPage: true,
      });

      // Dialog snapshot — captures the popover surface tokens.
      await page.getByTestId('section-dialog').getByRole('button', { name: 'Open dialog' }).click();
      const dialog = page.getByRole('dialog');
      await expect(dialog).toBeVisible();
      // Wait for fade-in to complete so the snapshot is opaque.
      await page.waitForTimeout(250);
      await expect(dialog).toHaveScreenshot(`dialog-${brand}-${mode}.png`);
    });
  }
}
