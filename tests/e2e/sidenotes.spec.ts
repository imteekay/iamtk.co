import { expect, test } from '@playwright/test';

test.describe('Sidenotes experiment and engine', () => {
  test('links Sidenotes from the experiments room reached from home', async ({
    page,
  }) => {
    await page.goto('/');
    const experimentsRoomLink = page.locator(
      'section#explore a[href="/experiments"]',
    );
    await expect(experimentsRoomLink).toBeVisible();
    await experimentsRoomLink.click();
    await expect(page).toHaveURL(/\/experiments$/);

    const experimentsSection = page.locator('section#experiments');
    await expect(experimentsSection).toBeVisible();

    const sidenotesLink = experimentsSection.getByRole('link', {
      name: 'Sidenotes',
    });
    await expect(sidenotesLink).toBeVisible();
    await sidenotesLink.click();

    await expect(page).toHaveURL(/\/experiments\/sidenotes$/);
    await expect(
      page.getByRole('heading', { level: 1, name: 'Sidenotes' }),
    ).toBeVisible();
  });

  test('renders non-overlapping right-margin sidenotes with cross-highlight on wide desktop', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/experiments/sidenotes');

    const rail = page.locator('aside.sidenotes-rail');
    await expect(rail).toBeVisible();

    const cards = rail.locator('.sidenote-card');
    const count = await cards.count();
    expect(count).toBeGreaterThanOrEqual(8);

    // Every pair of consecutive margin cards must have zero vertical overlap.
    const boxes = await cards.evaluateAll((els) =>
      els.map((el) => {
        const r = el.getBoundingClientRect();
        return { top: r.top, bottom: r.bottom, left: r.left };
      }),
    );

    const articleBox = await page.locator('article.post').boundingBox();
    expect(articleBox).not.toBeNull();

    for (let i = 0; i < boxes.length; i++) {
      expect(boxes[i].left).toBeGreaterThan(
        articleBox!.x + articleBox!.width + 16,
      );
      if (i > 0) {
        expect(boxes[i].top).toBeGreaterThanOrEqual(boxes[i - 1].bottom + 10);
      }
    }

    // Hovering a superscript cross-highlights its matching sidenote card.
    const firstRef = page.locator('article.post a[data-footnote-ref]').first();
    const firstCard = cards.first();
    await firstRef.hover();
    await expect(firstRef).toHaveClass(/is-active/);
    await expect(firstCard).toHaveClass(/is-active/);

    // Bottom footnotes section is collapsed visually while the right rail is active.
    await expect(
      page.locator('article.post section[data-footnotes]'),
    ).toBeHidden();
  });

  test('falls back to inline tap disclosure and bottom footnotes on mobile viewports', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/experiments/sidenotes');

    await expect(page.locator('aside.sidenotes-rail')).toHaveCount(0);
    await expect(
      page.locator('article.post section[data-footnotes]'),
    ).toBeVisible();

    const firstRef = page.locator('article.post a[data-footnote-ref]').first();
    await expect(firstRef).toHaveAttribute('aria-expanded', 'false');

    await firstRef.click();
    await expect(firstRef).toHaveAttribute('aria-expanded', 'true');

    const inlineCard = page.locator('aside.sidenote-inline');
    await expect(inlineCard).toBeVisible();
    await expect(inlineCard).toContainText('Edward Tufte');

    await inlineCard.getByRole('button', { name: 'Close sidenote' }).click();
    await expect(inlineCard).toHaveCount(0);
    await expect(firstRef).toHaveAttribute('aria-expanded', 'false');
  });
});
