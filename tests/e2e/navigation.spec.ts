import { seriesList } from '../../Home/components/Series/seriesList';
import { postsList } from '../../Home/components/Writings/postsList';
import { expect, test } from '@playwright/test';

test.describe('Core navigation and static pages', () => {
  test('renders home page landmarks and primary links', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('main#main')).toBeVisible();
    await expect(page.locator('header nav')).toBeVisible();
    await expect(page.locator('footer#footer')).toBeVisible();
    await expect(
      page.locator('header nav a[href="/writings"]').first(),
    ).toBeVisible();
  });

  test('renders writings list from postsList and navigates to a post', async ({
    page,
  }) => {
    await page.goto('/writings');

    const samplePosts = postsList.slice(0, 3);
    for (const post of samplePosts) {
      await expect(
        page.locator(`main a[href="${post.link}"]`).first(),
      ).toBeVisible();
    }

    const firstPost = postsList[0];
    await page.locator(`main a[href="${firstPost.link}"]`).first().click();
    await expect(page).toHaveURL(new RegExp(`${firstPost.link}$`));
    await expect(page.locator('article h1, main h1').first()).toBeVisible();
  });

  test('renders series list from seriesList and opens a series', async ({
    page,
  }) => {
    await page.goto('/series');

    const sampleSeries = seriesList.slice(0, 3);
    for (const item of sampleSeries) {
      await expect(
        page.locator(`main a[href="${item.link}"]`).first(),
      ).toBeVisible();
    }

    const firstSeries = seriesList[0];
    await page.locator(`main a[href="${firstSeries.link}"]`).first().click();
    await expect(page).toHaveURL(new RegExp(`${firstSeries.link}$`));
    await expect(page.locator('article h1, main h1').first()).toBeVisible();
  });

  test('renders habit tracker calendars', async ({ page }) => {
    await page.goto('/habit-tracker');

    await expect(
      page.getByRole('heading', { level: 1, name: /habit tracker/i }),
    ).toBeVisible();
    await expect(page.locator('main section svg').first()).toBeVisible();
  });

  test('renders commonplace book, filters search, and opens a topic page', async ({
    page,
  }) => {
    await page.goto('/commonplace');

    await expect(
      page.getByRole('heading', { level: 1, name: /commonplace book/i }),
    ).toBeVisible();

    const searchInput = page.getByPlaceholder(/search resources/i);
    await searchInput.fill('nonexistent-xyz-term-999');
    await expect(page.getByText('No results.')).toBeVisible();
    await searchInput.fill('');

    const softwareTopic = page
      .locator('main a[href="/commonplace/software"]')
      .first();
    await expect(softwareTopic).toBeVisible();
    await softwareTopic.click();
    await expect(page).toHaveURL(/\/commonplace\/software$/);
    await expect(page.locator('main h1').first()).toBeVisible();
  });
});
