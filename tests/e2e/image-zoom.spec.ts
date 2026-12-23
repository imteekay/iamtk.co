import { expect, test } from '@playwright/test';

const THEMES = ['dark', 'light'] as const;

test.describe('Article Medium-style image zoom', () => {
  for (const theme of THEMES) {
    test(`standard article (${theme}): zooms body images with pure Medium chrome and keeps CoverImage static`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: 1280, height: 900 });
      await page.addInitScript((selectedTheme) => {
        window.localStorage.setItem('theme', selectedTheme);
      }, theme);

      await page.goto(
        '/optimizing-nextjs-performance-lcp-render-delay-hydration',
      );
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);

      // CoverImage stays static and non-zoomable
      const coverImg = page.locator(
        'article.post > div img[alt="time lapse photography of sea wave"]',
      );
      await expect(coverImg).toBeVisible();
      await expect(coverImg).not.toHaveAttribute('data-zoomable-image', 'true');
      await coverImg.click();
      await expect(page.getByRole('dialog')).toHaveCount(0);

      // Raw MDX <img class="full" /> inside article body gets zoom-in affordance
      const bodyImg = page
        .locator('article.post .mdx-content img[data-zoomable-image="true"]')
        .first();
      await bodyImg.scrollIntoViewIfNeeded();
      await expect
        .poll(async () =>
          bodyImg.evaluate((el: HTMLImageElement) => el.naturalWidth),
        )
        .toBeGreaterThan(0);

      const inlineCursor = await bodyImg.evaluate(
        (el) => getComputedStyle(el).cursor,
      );
      expect(inlineCursor).toBe('zoom-in');

      // Click opens pure Medium single-image zoom (no gallery counter or arrows)
      await bodyImg.click();
      const dialog = page.getByRole('dialog', { name: 'Zoomed image' });
      await expect(dialog).toBeVisible();
      await expect(dialog).toHaveClass(/story-lightbox--single/);
      await expect(dialog.locator('.story-lightbox-counter')).toHaveCount(0);
      await expect(dialog.locator('.story-lightbox-nav')).toHaveCount(0);

      const zoomedImg = dialog.locator('.story-lightbox-img');
      await expect(zoomedImg).toBeVisible();
      const zoomedCursor = await zoomedImg.evaluate(
        (el) => getComputedStyle(el).cursor,
      );
      expect(zoomedCursor).toBe('zoom-out');

      // Clicking the zoomed image smoothly closes it
      await zoomedImg.click();
      await expect(dialog).toBeHidden();

      // Keyboard Enter zooms in and Escape dismisses
      await bodyImg.focus();
      await page.keyboard.press('Enter');
      await expect(dialog).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(dialog).toBeHidden();

      // Scrolling past threshold dismisses zoom smoothly
      await bodyImg.click();
      await expect(dialog).toBeVisible();
      await page.evaluate(() => window.scrollBy(0, 140));
      await expect(dialog).toBeHidden();
    });
  }

  test('SideBySideImages and Markdown images zoom on /taking-a-break', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto('/taking-a-break');

    const sideBySideImg = page
      .locator('article.post .side-by-side img[data-zoomable-image="true"]')
      .first();
    await sideBySideImg.scrollIntoViewIfNeeded();
    await sideBySideImg.click();

    const dialog = page.getByRole('dialog', { name: 'Zoomed image' });
    await expect(dialog).toBeVisible();
    await dialog.locator('.story-lightbox-img').click();
    await expect(dialog).toBeHidden();
  });
});
