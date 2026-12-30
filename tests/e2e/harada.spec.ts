import { expect, test } from '@playwright/test';

test.describe('Harada goal charts', () => {
  test('index lists the 10 goals and opens one', async ({ page }) => {
    await page.goto('/life-design/goals');
    const links = page.locator(
      'main section li a[href^="/life-design/goals/"]',
    );
    await expect(links).toHaveCount(10);
    await links.first().click();
    await expect(page).toHaveURL(/\/life-design\/goals\/ml-research$/);
  });

  test('a goal page renders 81 cells and pillar links reach their section', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto('/life-design/goals/work');
    await expect(page.locator('[data-cell]')).toHaveCount(81);
    await expect(page.locator('[data-cell="action"]')).toHaveCount(64);

    await page.locator('[data-cell] a[href="#speed-ups"]').click();
    await expect(page.locator('section#speed-ups h3')).toBeInViewport();
  });

  test('the chart fits a phone without sideways scrolling', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await page.goto('/life-design/goals/exercise');
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });

  test('stays unlisted: no link from /life-design and noindex on the pages', async ({
    page,
  }) => {
    await page.goto('/life-design');
    await expect(page.locator('a[href^="/life-design/goals"]')).toHaveCount(0);

    for (const path of ['/life-design/goals', '/life-design/goals/work']) {
      await page.goto(path);
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
        'content',
        'noindex,follow',
      );
    }
  });
});
