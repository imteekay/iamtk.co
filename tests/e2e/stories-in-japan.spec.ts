import { expect, test } from '@playwright/test';

const THEMES = ['dark', 'light'] as const;

test.describe('Stories in Japan (EN & pt-BR)', () => {
  for (const theme of THEMES) {
    test(`desktop (${theme}): renders cleanly, loads images, lightbox & 23-chapter TOC work`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: 1280, height: 900 });
      await page.addInitScript((selectedTheme) => {
        window.localStorage.setItem('theme', selectedTheme);
      }, theme);

      await page.goto('/stories-in-japan');
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      await expect(
        page.getByRole('heading', { level: 1, name: 'Stories in Japan' }),
      ).toBeVisible();

      // Zero horizontal overflow across the page
      const overflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth >
          document.documentElement.clientWidth,
      );
      expect(overflow).toBe(false);

      // 23 H2 chapters rendered and represented in the TOC rail
      const h2Count = await page.locator('article.post h2').count();
      expect(h2Count).toBe(23);

      // Scroll slightly so desktop TOC rail becomes visible
      await page.evaluate(() => window.scrollTo(0, 600));
      const tocRail = page.locator('.toc-rail');
      await expect(tocRail).toBeVisible();
      await expect(tocRail.locator('li.toc-sec')).toHaveCount(23);

      // Cover image and first story image load with non-zero natural dimensions
      const firstPhotoBtn = page.locator('button.story-photo-btn').first();
      await firstPhotoBtn.scrollIntoViewIfNeeded();
      const firstImg = firstPhotoBtn.locator('img');
      await expect(firstImg).toBeVisible();
      await expect
        .poll(async () =>
          firstImg.evaluate((el: HTMLImageElement) => el.naturalWidth),
        )
        .toBeGreaterThan(0);

      // Scroll to first photo gallery and verify grid layout + images load
      const firstGallery = page.locator('.story-gallery-wrap').first();
      await firstGallery.scrollIntoViewIfNeeded();
      const firstGalleryImg = firstGallery.locator('img').first();
      await expect
        .poll(async () =>
          firstGalleryImg.evaluate((el: HTMLImageElement) => el.naturalWidth),
        )
        .toBeGreaterThan(0);

      // Open lightbox on click, navigate with Next / Keyboard, close on Escape
      await firstPhotoBtn.scrollIntoViewIfNeeded();
      const triggerCursor = await firstPhotoBtn.evaluate(
        (el) => getComputedStyle(el).cursor,
      );
      expect(triggerCursor).toBe('zoom-in');
      await firstPhotoBtn.click();

      const dialog = page.getByRole('dialog', { name: 'Photo viewer' });
      await expect(dialog).toBeVisible();
      await expect(dialog.locator('.story-lightbox-counter')).toHaveText(
        '1 / 194',
      );
      const zoomedCursor = await dialog
        .locator('.story-lightbox-img')
        .evaluate((el) => getComputedStyle(el).cursor);
      expect(zoomedCursor).toBe('zoom-out');

      await page.keyboard.press('ArrowRight');
      await expect(dialog.locator('.story-lightbox-counter')).toHaveText(
        '2 / 194',
      );

      await page.keyboard.press('ArrowLeft');
      await expect(dialog.locator('.story-lightbox-counter')).toHaveText(
        '1 / 194',
      );

      await page.keyboard.press('Escape');
      await expect(dialog).toBeHidden();

      // Click zoomed image closes it, and scrolling dismisses it
      await firstPhotoBtn.click();
      await expect(dialog).toBeVisible();
      await dialog.locator('.story-lightbox-img').click();
      await expect(dialog).toBeHidden();

      await firstPhotoBtn.click();
      await expect(dialog).toBeVisible();
      await page.evaluate(() => window.scrollBy(0, 140));
      await expect(dialog).toBeHidden();
    });

    test(`mobile (${theme}): zero overflow, bento galleries, mobile TOC, and lightbox work`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: 375, height: 812 });
      await page.addInitScript((selectedTheme) => {
        window.localStorage.setItem('theme', selectedTheme);
      }, theme);

      await page.goto('/stories-in-japan');
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      await expect(
        page.getByRole('heading', { level: 1, name: 'Stories in Japan' }),
      ).toBeVisible();

      // Zero horizontal overflow on 375px mobile viewport
      const overflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth >
          document.documentElement.clientWidth,
      );
      expect(overflow).toBe(false);

      // Mobile TOC disclosure opens and lists all 23 chapters
      const tocToggle = page.locator('.toc-mobile-toggle');
      await expect(tocToggle).toBeVisible();
      await tocToggle.click();
      await expect(page.locator('#toc-mobile-list li')).toHaveCount(23);
      await tocToggle.click();

      // Check a 3-up gallery has zero overflow and bento first tile spans full width
      const threeUpGallery = page
        .locator('.story-gallery-wrap.count-3')
        .first();
      await threeUpGallery.scrollIntoViewIfNeeded();
      const boxes = await threeUpGallery
        .locator('.story-gallery-tile')
        .evaluateAll((els) => els.map((el) => el.getBoundingClientRect()));
      expect(boxes.length).toBe(3);
      expect(boxes[0].width).toBeGreaterThan(boxes[1].width * 1.5);
      expect(boxes[0].right).toBeLessThanOrEqual(376);

      // Open lightbox via tap and navigate with mobile controls
      await threeUpGallery.locator('.story-gallery-tile').first().click();
      const dialog = page.getByRole('dialog', { name: 'Photo viewer' });
      await expect(dialog).toBeVisible();
      const beforeText = await dialog
        .locator('.story-lightbox-counter')
        .textContent();
      await dialog
        .locator(
          '.story-lightbox-mobile-controls button[aria-label="Next photo"]',
        )
        .click();
      const afterText = await dialog
        .locator('.story-lightbox-counter')
        .textContent();
      expect(afterText).not.toBe(beforeText);
      await dialog.getByRole('button', { name: 'Close photo viewer' }).click();
      await expect(dialog).toBeHidden();
    });
  }

  test('bilingual toggle switches between EN and pt-BR, and internal links resolve', async ({
    page,
  }) => {
    await page.goto('/stories-in-japan');

    // Toggle to Portuguese
    const ptLink = page.getByRole('link', { name: /Leia em Português/i });
    await expect(ptLink).toBeVisible();
    await ptLink.click();

    await expect(page).toHaveURL(/\/pt-BR\/stories-in-japan$/);
    await expect(
      page.getByRole('heading', { level: 1, name: 'Histórias do Japão' }),
    ).toBeVisible();
    await expect(page.locator('article.post')).toHaveAttribute('lang', 'pt-BR');
    await expect(page.locator('article.post h2')).toHaveCount(23);

    // Toggle back to English
    const enLink = page.getByRole('link', { name: /Read in English/i });
    await expect(enLink).toBeVisible();
    await enLink.click();
    await expect(page).toHaveURL(/\/stories-in-japan$/);

    // Taking a Break links internally to /stories-in-japan
    await page.goto('/taking-a-break');
    const internalLink = page.locator(
      'article.post a[href="/stories-in-japan"]',
    );
    await expect(internalLink).toBeVisible();
    await internalLink.click();
    await expect(page).toHaveURL(/\/stories-in-japan$/);

    // /tags/stories lists Stories in Japan
    await page.goto('/tags/stories');
    await expect(
      page.locator('article a[href="/stories-in-japan"]'),
    ).toBeVisible();
  });
});
