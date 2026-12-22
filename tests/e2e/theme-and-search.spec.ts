import { expect, test } from '@playwright/test';

test.describe('Theme settings and kbar command palette', () => {
  test('toggles dark/light theme in display settings and persists across reload', async ({
    page,
  }) => {
    await page.goto('/');

    const html = page.locator('html');
    const initialTheme = await html.getAttribute('data-theme');

    await page.getByRole('button', { name: 'Open display settings' }).click();
    const dialog = page.getByRole('dialog', { name: 'Display settings' });
    await expect(dialog).toBeVisible();

    const darkModeCheckbox = dialog.getByLabel('Dark mode');
    await darkModeCheckbox.click();

    const expectedTheme = initialTheme === 'dark' ? 'light' : 'dark';
    await expect(html).toHaveAttribute('data-theme', expectedTheme);

    await page.reload();
    await expect(page.locator('html')).toHaveAttribute(
      'data-theme',
      expectedTheme,
    );
  });

  test('opens kbar command palette, searches, and navigates to Writings', async ({
    page,
  }) => {
    await page.goto('/');
    await expect(page.locator('main#main')).toBeVisible();

    await page.keyboard.press('ControlOrMeta+k');
    const searchInput = page.locator('input[placeholder]').last();
    await expect(searchInput).toBeVisible();

    await searchInput.fill('Writing');
    const writingsOption = page.getByRole('option', { name: /Writing/i });
    await expect(writingsOption).toBeVisible();
    await expect(writingsOption).toHaveAttribute('aria-selected', 'true');
    await page.keyboard.press('Enter');

    await expect(page).toHaveURL(/\/writings$/);
    await expect(page.locator('main h1').first()).toBeVisible();
  });

  test('renders kbar command palette above article content on post pages', async ({
    page,
  }) => {
    await page.goto('/finetuning-foundation-models');
    await expect(page.locator('article.post')).toBeVisible();
    await page.evaluate(() => window.scrollTo(0, 600));

    await page.keyboard.press('ControlOrMeta+k');
    const searchInput = page.locator('input[placeholder]').last();
    await expect(searchInput).toBeVisible();

    const isTopmost = await searchInput.evaluate((input) => {
      const rect = input.getBoundingClientRect();
      const topEl = document.elementFromPoint(
        rect.left + rect.width / 2,
        rect.top + rect.height / 2,
      );
      return topEl === input || input.contains(topEl);
    });
    expect(isTopmost).toBe(true);
  });

  test('opens kbar from the navbar trigger and closes settings with Escape', async ({
    page,
  }) => {
    await page.goto('/writings');

    await page
      .locator('header')
      .getByRole('button', { name: /Open command menu/i })
      .click();
    const searchInput = page.locator('input[placeholder]').last();
    await expect(searchInput).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(searchInput).not.toBeVisible();

    await page.getByRole('button', { name: 'Open display settings' }).click();
    const dialog = page.getByRole('dialog', { name: 'Display settings' });
    await expect(dialog).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(dialog).not.toBeVisible();
  });
});
