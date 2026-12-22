import { expect, Locator, Page, test } from '@playwright/test';

const POST = '/2023-in-review';
const INNER = '/i-read-47-books-in-the-first-6-months-of-2023-now-what';
const OUTSIDE = 'https://teekay.substack.com/';

/**
 * Scrolls an inline link into view, flushes the browser's async scroll event,
 * clears LinkPopup's `scrolled` guard via a pointermove, and hovers the link's
 * first client rect until its popup opens. Retrying via `toPass()` handles any
 * lazy-loaded image above the fold shifting scroll position during OPEN_DELAY.
 */
async function openPopupByHover(page: Page, link: Locator): Promise<Locator> {
  const popup = page.locator('.lp-pop:not(.is-leaving)');

  await expect(async () => {
    await link.scrollIntoViewIfNeeded();
    await page.evaluate(
      () =>
        new Promise<void>((resolve) => {
          requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
        }),
    );
    await page.mouse.move(4, 4);
    const point = await link.evaluate((el) => {
      const rect = el.getClientRects()[0] ?? el.getBoundingClientRect();
      return {
        x: rect.left + Math.min(12, rect.width / 2),
        y: rect.top + rect.height / 2,
      };
    });
    await page.mouse.move(point.x, point.y);
    await expect(popup).toBeVisible({ timeout: 1_000 });
  }).toPass({ timeout: 10_000 });

  return popup;
}

test.describe('Link popups', () => {
  test('opens an internal page preview on hover and closes on Escape', async ({
    page,
  }) => {
    await page.goto(POST, { waitUntil: 'load' });

    const link = page
      .locator(`article a[href="${INNER}"][data-preview]`)
      .first();
    await expect(link).toBeVisible();

    const popup = await openPopupByHover(page, link);
    await expect(popup).toHaveClass(/is-page/);
    await expect(popup.locator('.lp-article')).toBeVisible({ timeout: 15_000 });
    await expect(page.locator('a.is-previewed')).toHaveCount(1);

    await page.keyboard.press('Escape');
    await expect(popup).toHaveCount(0);
  });

  test('opens a card popup with site icon for an external link', async ({
    page,
  }) => {
    await page.goto(POST, { waitUntil: 'load' });

    const externalLink = page
      .locator(`article a[href="${OUTSIDE}"][data-preview]`)
      .first();
    await expect(externalLink).toHaveAttribute('data-icon', /.+/);

    const popup = await openPopupByHover(page, externalLink);
    await expect(popup).toHaveClass(/is-card/);
    await expect(popup.locator('.lp-card-title')).not.toBeEmpty();
    await expect(popup.locator('.lp-title .lp-mk')).toBeVisible();
  });

  test('supports pin, maximize, restore, and collapse controls', async ({
    page,
  }) => {
    await page.goto(POST, { waitUntil: 'load' });

    const link = page
      .locator(`article a[href="${INNER}"][data-preview]`)
      .first();
    await expect(link).toBeVisible();

    const popup = await openPopupByHover(page, link);

    await popup.locator('.lp-bar button[aria-label="Pin"]').click();
    await expect(popup).toHaveClass(/is-pinned/);

    await popup.locator('.lp-bar button[aria-label="Maximize"]').click();
    await expect(popup).toHaveClass(/is-max/);

    await popup.locator('.lp-bar button[aria-label="Restore"]').click();
    await expect(popup).not.toHaveClass(/is-max/);

    await popup.locator('.lp-bar button[aria-label="Collapse"]').click();
    await expect(popup).toHaveClass(/is-collapsed/);
  });

  test('excludes header links from previews', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('header nav a').first()).toBeVisible();
    await expect(page.locator('#main a[data-preview]').first()).toBeVisible();
    await expect(page.locator('header a[data-preview]')).toHaveCount(0);

    const writingsNav = page.locator('header nav a[href="/writings"]').first();
    await writingsNav.focus();
    await expect(page.locator('.lp-pop')).toHaveCount(0);
  });

  test('disables popups when linkPreviews is false in settings', async ({
    page,
  }) => {
    await page.addInitScript(() => {
      window.localStorage.setItem(
        'settings',
        JSON.stringify({ linkPreviews: false }),
      );
    });

    await page.goto(POST, { waitUntil: 'load' });

    const link = page.locator(`article a[href="${INNER}"]`).first();
    await expect(link).toBeVisible();
    await link.focus();
    await expect(page.locator('.lp-pop')).toHaveCount(0);
  });
});
