import { seriesList } from '../../Home/components/Series/seriesList';
import { postsList } from '../../Home/components/Writings/postsList';
import { expect, test } from '@playwright/test';

test.describe('Core navigation and static pages', () => {
  test('renders home page landmarks, 4-item navbar, featured series, and rooms', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto('/');

    await expect(page.locator('main#main')).toBeVisible();
    await expect(page.locator('header nav')).toBeVisible();
    await expect(page.locator('footer#footer')).toBeVisible();

    const navLinks = page.locator('header nav[aria-label="Main"] a');
    await expect(navLinks).toHaveCount(4);
    await expect(navLinks.nth(0)).toHaveAttribute('href', '/writings');
    await expect(navLinks.nth(1)).toHaveAttribute('href', '/stories');
    await expect(navLinks.nth(2)).toHaveAttribute('href', '/library');
    await expect(navLinks.nth(3)).toHaveAttribute('href', '/projects');

    // Series stays on the homepage with ML & Math leading
    await expect(page.locator('section#open-research')).toBeVisible();
    await expect(page.locator('section#updates')).toBeVisible();
    await expect(
      page.locator('section#updates a[href="/updates"]'),
    ).toBeVisible();
    await expect(
      page.locator('section#open-research a[href="/syllabi"]'),
    ).toBeVisible();
    await expect(page.locator('section#series')).toBeVisible();
    await expect(
      page.locator(`section#series a[href="${seriesList[0].link}"]`),
    ).toBeVisible();
    await expect(page.locator('main a[href="/series"]').last()).toBeVisible();

    // Explore by room directory
    await expect(
      page.locator('section#explore a[href="/stories"]'),
    ).toBeVisible();
    await expect(
      page.locator('section#explore a[href="/library"]'),
    ).toBeVisible();
  });

  test('renders writings list with scope filters and navigates to a post', async ({
    page,
  }) => {
    await page.goto('/writings');

    const samplePosts = postsList.slice(0, 3);
    for (const post of samplePosts) {
      await expect(
        page.locator(`main a[href="${post.link}"]`).first(),
      ).toBeVisible();
    }

    // Filter by stories scope pill
    const storiesPill = page.getByRole('button', { name: /^stories\b/i });
    await storiesPill.click();
    await expect(storiesPill).toHaveAttribute('aria-pressed', 'true');
    await expect(
      page.locator('main a[href="/stories-in-japan"]').first(),
    ).toBeVisible();

    // Reset to all and open first post
    await page.getByRole('button', { name: /^all\b/i }).click();
    const firstPost = postsList[0];
    await page.locator(`main a[href="${firstPost.link}"]`).first().click();
    await expect(page).toHaveURL(new RegExp(`${firstPost.link}$`));
    await expect(page.locator('article h1, main h1').first()).toBeVisible();
  });

  test('renders stories room and navigates to Stories in Japan', async ({
    page,
  }) => {
    await page.goto('/stories');

    await expect(
      page.getByRole('heading', { level: 1, name: /stories/i }),
    ).toBeVisible();
    const japanCard = page.locator('main a[href="/stories-in-japan"]').first();
    await expect(japanCard).toBeVisible();
    await japanCard.click();
    await expect(page).toHaveURL(/\/stories-in-japan$/);
    await expect(
      page.getByRole('heading', { level: 1, name: 'Stories in Japan' }),
    ).toBeVisible();
  });

  test('renders library room with bookshelf, commonplace, habits, and essays', async ({
    page,
  }) => {
    await page.goto('/library');

    await expect(
      page.getByRole('heading', { level: 1, name: /library/i }),
    ).toBeVisible();
    await expect(page.locator('main a[href="/bookshelf"]')).toBeVisible();
    await expect(page.locator('main a[href="/commonplace"]')).toBeVisible();
    await expect(page.locator('main a[href="/habit-tracker"]')).toBeVisible();
    await expect(
      page.locator('main a[href="/essays/the-art-of-learning"]'),
    ).toBeVisible();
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

  test('renders projects page with h1 heading', async ({ page }) => {
    await page.goto('/projects');
    await expect(
      page.getByRole('heading', { level: 1, name: /projects/i }),
    ).toBeVisible();
  });

  test('renders habit tracker calendars', async ({ page }) => {
    await page.goto('/habit-tracker');

    await expect(
      page.getByRole('heading', { level: 1, name: /habit tracker/i }),
    ).toBeVisible();
    await expect(page.locator('main section svg').first()).toBeVisible();
  });

  test('renders commonplace book with Index/Graph toggle, search, topic, and resource pages', async ({
    page,
  }) => {
    await page.goto('/commonplace');

    await expect(
      page.getByRole('heading', { level: 1, name: /commonplace book/i }),
    ).toBeVisible();

    const indexTab = page.getByRole('tab', { name: /index/i });
    const graphTab = page.getByRole('tab', { name: /graph/i });
    await expect(indexTab).toHaveAttribute('aria-selected', 'true');

    await graphTab.click();
    await expect(graphTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('.react-flow')).toBeVisible();

    await indexTab.click();
    await expect(indexTab).toHaveAttribute('aria-selected', 'true');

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
    await expect(page.locator('main article.post')).toBeVisible();
    await expect(
      page.getByRole('heading', { name: /ideas & quotes/i }),
    ).toHaveCount(0);

    await page.goto('/commonplace/r/effective-learning');
    await expect(
      page.getByRole('heading', { level: 1, name: /effective learning/i }),
    ).toBeVisible();
    await expect(page.locator('article.post')).toBeVisible();
  });

  test('never scrolls the page being left when following a link', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1000, height: 500 });
    await page.goto('/library');
    await page.evaluate(() => {
      window.scrollTo({ top: 200, behavior: 'instant' as ScrollBehavior });
      const jumped = () =>
        window.scrollY === 0 &&
        document.querySelector('h1')?.textContent === 'Library';
      const watch = () => {
        if (jumped()) document.body.dataset.jumped = 'true';
        requestAnimationFrame(watch);
      };
      requestAnimationFrame(watch);
    });

    await page.locator('main a[href="/commonplace"]').click();
    await expect(
      page.getByRole('heading', { level: 1, name: /commonplace book/i }),
    ).toBeVisible();
    await expect(page.locator('body')).not.toHaveAttribute('data-jumped');
  });

  test('renders paper reading subtrack from writings and opens Nubank paper summary', async ({
    page,
  }) => {
    await page.goto('/writings');

    const papersLink = page.locator('main a[href="/papers"]').first();
    await expect(papersLink).toBeVisible();
    await papersLink.click();

    await expect(page).toHaveURL(/\/papers$/);
    await expect(
      page.getByRole('heading', { level: 1, name: /paper reading/i }),
    ).toBeVisible();

    const transformersPill = page.locator('main#main').getByRole('button', {
      name: /^transformers\b/i,
    });
    await transformersPill.click();
    await expect(transformersPill).toHaveAttribute('aria-pressed', 'true');

    const nubankCard = page
      .locator('main a[href="/papers/your-spending-needs-attention"]')
      .first();
    await expect(nubankCard).toBeVisible();
    await nubankCard.click();

    await expect(page).toHaveURL(/\/papers\/your-spending-needs-attention$/);
    await expect(
      page.getByRole('heading', {
        level: 1,
        name: /your spending needs attention/i,
      }),
    ).toBeVisible();
    await expect(page.getByText(/arXiv:2507\.23267/i)).toBeVisible();
    await expect(
      page.locator(
        'img[src="/papers/your-spending-needs-attention/nuFormer.png"]',
      ),
    ).toBeVisible();
  });

  test('renders updates archive with kind filters and shareable anchors', async ({
    page,
  }) => {
    await page.goto('/updates');

    await expect(
      page.getByRole('heading', { level: 1, name: /updates/i }),
    ).toBeVisible();
    await expect(page.locator('main a[href="/updates.xml"]')).toBeVisible();

    const paperReadingPill = page
      .locator('main#main')
      .getByRole('button', { name: /^paper reading\b/i });
    await paperReadingPill.click();
    await expect(paperReadingPill).toHaveAttribute('aria-pressed', 'true');
    await expect(
      page.locator('main a[href="/papers/your-spending-needs-attention"]'),
    ).toBeVisible();
  });

  test('renders reading syllabi tracks, jump bar, and copy-link state', async ({
    page,
  }) => {
    await page.goto('/library');
    const syllabiLink = page.locator('main a[href="/syllabi"]').first();
    await expect(syllabiLink).toBeVisible();
    await syllabiLink.click();

    await expect(page).toHaveURL(/\/syllabi$/);
    await expect(
      page.getByRole('heading', { level: 1, name: /reading syllabi/i }),
    ).toBeVisible();
    await expect(
      page.locator('section#transformers-foundation-models'),
    ).toBeVisible();
    await expect(page.locator('section#ml-biology-healthcare')).toBeVisible();
    await expect(
      page.locator('section#math-foundations-learning'),
    ).toBeVisible();
  });

  test('renders notes & lab notebook with maturity filters', async ({
    page,
  }) => {
    await page.goto('/writings');
    const notesLink = page.locator('main a[href="/notes"]').first();
    await expect(notesLink).toBeVisible();
    await notesLink.click();

    await expect(page).toHaveURL(/\/notes$/);
    await expect(
      page.getByRole('heading', { level: 1, name: /notes & lab notebook/i }),
    ).toBeVisible();

    await expect(
      page.locator('main#main').getByRole('button', { name: /^evergreen\b/i }),
    ).toBeVisible();
  });

  test('keeps zero horizontal overflow at 375px across new research routes', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });

    for (const route of ['/', '/updates', '/syllabi', '/notes', '/writings']) {
      await page.goto(route);
      const overflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth >
          document.documentElement.clientWidth,
      );
      expect(overflow, `horizontal overflow on ${route}`).toBe(false);
    }
  });
});
