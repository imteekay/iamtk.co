import { reviewedBooks } from '../../data/bookshelf/sampleBooks';
import { expect, test } from '@playwright/test';

test.describe('Interactive bookshelf fallback (no WebGL)', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      const originalGetContext = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function patchedGetContext(
        this: HTMLCanvasElement,
        type: string,
        ...args: unknown[]
      ) {
        if (
          type === 'webgl' ||
          type === 'webgl2' ||
          type === 'experimental-webgl'
        ) {
          return null;
        }
        return originalGetContext.apply(this, [type, ...args] as never);
      } as typeof HTMLCanvasElement.prototype.getContext;
    });

    await page.goto('/legacy-bookshelf');
  });

  test('lists all reviewed books and opens/dismisses a review preview with Escape', async ({
    page,
  }) => {
    const shelf = page.getByRole('region', { name: 'Interactive bookshelf' });
    await expect(shelf).toBeVisible();
    await expect(shelf.getByText(/3D shelf is unavailable/i)).toBeVisible();

    const bookButtons = shelf
      .getByRole('list', { name: 'Books' })
      .getByRole('button');
    await expect(bookButtons).toHaveCount(reviewedBooks.length);

    const deepWork = reviewedBooks[0];
    const deepWorkBtn = shelf.getByRole('button', { name: deepWork.title });
    await deepWorkBtn.click();

    await expect(deepWorkBtn).toHaveAttribute('aria-pressed', 'true');
    const detail = shelf.getByRole('complementary');
    await expect(detail).toBeVisible();
    await expect(
      detail.getByRole('heading', { level: 2, name: deepWork.title }),
    ).toBeVisible();
    await expect(
      detail.getByText(deepWork.author, { exact: true }),
    ).toBeVisible();
    await expect(
      detail.getByRole('link', { name: 'Read the full review' }),
    ).toHaveAttribute('href', `/bookshelf/${deepWork.id}`);

    await page.keyboard.press('Escape');
    await expect(detail).toHaveCount(0);
    await expect(deepWorkBtn).toBeFocused();
  });

  test('links custom essay/series books properly and restores focus via Return to shelf', async ({
    page,
  }) => {
    const shelf = page.getByRole('region', { name: 'Interactive bookshelf' });
    await expect(shelf.getByRole('list', { name: 'Books' })).toBeVisible();

    const artOfLearningBtn = shelf.getByRole('button', {
      name: 'The Art of Learning',
    });
    await artOfLearningBtn.click();
    await expect(
      shelf.getByRole('link', { name: 'Read the essay' }),
    ).toHaveAttribute('href', '/essays/the-art-of-learning');

    const interpreterBtn = shelf.getByRole('button', {
      name: 'Writing an Interpreter in Go',
    });
    await interpreterBtn.click();
    await expect(
      shelf.getByRole('link', { name: 'Read the series' }),
    ).toHaveAttribute('href', '/series/building-an-interpreter');

    await shelf.getByRole('button', { name: 'Return to shelf' }).click();
    await expect(shelf.getByRole('complementary')).toHaveCount(0);
    await expect(interpreterBtn).toBeFocused();
  });
});
