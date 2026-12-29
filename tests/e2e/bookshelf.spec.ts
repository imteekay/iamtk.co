import { books } from '../../data/bookshelf/books';
import { devices, expect, type Page, test } from '@playwright/test';

const first = books[0];
const [second, third] = books.filter((book) =>
  book.review?.href.startsWith('/bookshelf/'),
);

const spine = (page: Page, book: typeof books[number]) =>
  page.getByRole('button', {
    name: `${book.title}, ${book.author}`,
    exact: true,
  });

const details = (page: Page) =>
  page.getByRole('complementary', { name: 'Book details' });

const heading = (page: Page, name: string) =>
  details(page).getByRole('heading', { level: 2, name, exact: true });

test.describe('Bookshelf on desktop', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/bookshelf');
  });

  test('shows every book and previews on hover', async ({ page }) => {
    const spines = page
      .getByRole('group', { name: 'Books' })
      .getByRole('button');
    await expect(spines).toHaveCount(books.length);
    await expect(heading(page, first.title)).toBeVisible();

    await spine(page, second).hover();
    await expect(heading(page, second.title)).toBeVisible();
    await expect(
      details(page).getByRole('link', { name: 'Read the full review' }),
    ).toHaveAttribute('href', `/bookshelf/${second.id}`);
  });

  test('pins on click until Escape', async ({ page }) => {
    await spine(page, second).click();
    await expect(spine(page, second)).toHaveAttribute('aria-pressed', 'true');

    await spine(page, third).hover();
    await expect(heading(page, second.title)).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(spine(page, second)).toHaveAttribute('aria-pressed', 'false');
    await spine(page, first).hover();
    await expect(heading(page, first.title)).toBeVisible();
  });

  test('filters by the year a book was read', async ({ page }) => {
    const year = first.year!;
    const other = books.find((book) => book.year && book.year !== year)!;

    await page
      .getByRole('navigation', { name: 'Filter by reading year' })
      .getByRole('button', { name: String(year) })
      .click();

    await expect(page).toHaveURL(new RegExp(`#${year}$`));
    await expect(spine(page, other)).toBeDisabled();
    await expect(spine(page, first)).toBeEnabled();
  });

  test('moves between books with the arrow keys', async ({ page }) => {
    await spine(page, first).focus();
    await page.keyboard.press('ArrowRight');
    await expect(spine(page, books[1])).toBeFocused();
    await expect(heading(page, books[1].title)).toBeVisible();

    await page.keyboard.press('End');
    await expect(spine(page, books[books.length - 1])).toBeFocused();
  });
});

test.describe('Bookshelf on touch screens', () => {
  const { defaultBrowserType: _, ...phone } = devices['Pixel 5'];
  test.use(phone);

  test('opens and closes a bottom sheet', async ({ page }) => {
    await page.goto('/bookshelf');
    await expect(details(page)).toBeHidden();

    // Deep Work sits where the sheet opens, so the page has to scroll.
    await spine(page, first).tap();
    await expect(heading(page, first.title)).toBeVisible();
    await expect(async () => {
      const sheet = (await details(page).boundingBox())!;
      const box = (await spine(page, first).boundingBox())!;
      expect(box.y + box.height).toBeLessThanOrEqual(sheet.y);
    }).toPass();

    await details(page).getByRole('button', { name: 'Close details' }).tap();
    await expect(details(page)).toBeHidden();
    await expect(spine(page, first)).toBeFocused();
  });
});
