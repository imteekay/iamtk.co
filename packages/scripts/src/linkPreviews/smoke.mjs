// Smoke test for the link popups (Base/components/LinkPopup), in headless Chrome,
// against a running `yarn dev`. Not part of the build: needs puppeteer-core and a
// local Chrome.
//
//   npx -y -p puppeteer-core node packages/scripts/src/linkPreviews/smoke.mjs
//
// Env: BASE (default http://localhost:3000), CHROME (path to Chrome),
// PUPPETEER_CORE (path to the puppeteer-core module, if not resolvable).

const BASE = process.env.BASE || 'http://localhost:3000';
const CHROME =
  process.env.CHROME ||
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const { default: puppeteer } = await import(
  process.env.PUPPETEER_CORE || 'puppeteer-core'
);

const sleep = (t) => new Promise((r) => setTimeout(r, t));
let failures = 0;
const check = (name, ok, detail = '') => {
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ` — ${detail}` : ''}`);
  if (!ok) failures += 1;
};

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'new',
});
const page = await browser.newPage();
page.on('pageerror', (e) => console.log('pageerror:', e.message));
await page.setViewport({ width: 1280, height: 900 });

const go = async (path) => {
  await page.goto(BASE + path, { waitUntil: 'load', timeout: 180000 });
  await sleep(1200);
};
const popups = () =>
  page.$$eval('.lp-pop:not(.is-leaving)', (els) =>
    els.map((e) => ({
      cls: e.className,
      body: e.querySelector('.lp-body').textContent.trim().slice(0, 60),
      loading: !!e.querySelector('.lp-loading-bar'),
    })),
  );
// Hover the first line of a link, coming from its left, and wait for its popup.
const hover = async (sel, { wait = 700, from } = {}) => {
  await page.$eval(sel, (a) => a.scrollIntoView({ block: 'center' }));
  await sleep(400);
  const r = await page.$eval(sel, (a) => {
    const q = a.getClientRects()[0];
    return { x: q.x + 8, y: q.y + q.height / 2 };
  });
  await page.mouse.move(from?.x ?? r.x - 40, from?.y ?? r.y);
  await page.mouse.move(r.x, r.y, { steps: 3 });
  await sleep(wait);
  return r;
};
const away = async () => {
  await page.mouse.move(1275, 895, { steps: 2 });
  await sleep(600);
};

// 1. Design and marks, on a post with outside links.
await go('/2023-in-review');
const marks = await page.$$eval(
  'article a[data-icon], article a[data-mark]',
  (as) => as.map((a) => a.dataset.icon || a.dataset.mark),
);
check(
  'links carry logos or marks',
  marks.length > 0,
  `${marks.length}: ${[...new Set(marks)].join(' ')}`,
);
await hover('article a[href="https://teekay.substack.com/"]');
const look = await page.evaluate(() => {
  const p = document.querySelector('.lp-pop');
  const a = document.querySelector('a.is-previewed');
  if (!p) return null;
  const s = getComputedStyle(p);
  return {
    shadow: s.boxShadow,
    radius: s.borderRadius,
    border: s.borderTopWidth,
    linkBg: a && getComputedStyle(a).backgroundColor,
    titleMark: !!p.querySelector('.lp-title .lp-mk'),
  };
});
check(
  'popup: ink border, hard offset shadow, square',
  !!look &&
    look.border === '1px' &&
    /4px 4px 0px/.test(look.shadow) &&
    look.radius === '0px',
  JSON.stringify(look),
);
check(
  'previewed link is inverted',
  !!look && look.linkBg !== 'rgba(0, 0, 0, 0)',
);
check('title bar shows the logo', !!look?.titleMark);
await away();
check('popup closes when the pointer leaves', (await popups()).length === 0);

// 2. Nested popups: a link inside an article popup opens a child beside it.
const inner = '/i-read-47-books-in-the-first-6-months-of-2023-now-what';
await hover(`article a[href="${inner}"]`, { wait: 2500 });
const parentBox = await page.evaluate(() =>
  document.querySelector('.lp-pop')?.getBoundingClientRect().toJSON(),
);
const childSel = '.lp-pop .lp-body a[data-preview]';
const hasChildLink = await page.$(childSel);
check('article popup marks its own links', !!hasChildLink);
if (hasChildLink && parentBox) {
  // Into the popup, then onto a link in it.
  await page.mouse.move(parentBox.x + 40, parentBox.y + 60, { steps: 6 });
  await sleep(300);
  const r = await page.$eval(childSel, (a) => {
    a.scrollIntoView({ block: 'center' });
    const q = a.getClientRects()[0];
    return { x: q.x + 8, y: q.y + q.height / 2 };
  });
  await page.mouse.move(r.x, r.y, { steps: 6 });
  await sleep(1500);
  const ps = await popups();
  check(
    'nested popup opens, parent stays',
    ps.length === 2 && ps[1].cls.includes('is-nested'),
    ps.map((p) => p.cls).join(' | '),
  );
  // Pin the child, leave: the child stays, the parent goes.
  await page.click('.lp-pop.is-nested .lp-bar button[aria-label="Pin"]');
  await away();
  await sleep(500);
  const after = await popups();
  check(
    'pinned child survives its parent',
    after.length === 1 && after[0].cls.includes('is-pinned'),
    after.map((p) => p.cls).join(' | '),
  );
  await page.keyboard.down('Shift');
  await page.keyboard.press('Escape');
  await page.keyboard.up('Shift');
  await sleep(300);
  check('Shift+Esc closes everything', (await popups()).length === 0);
}

// 3. Hover triangle: crossing another link on the way to the popup.
await go('/2023-in-review');
const links = await page.$$eval('article p a[data-preview]', (as) =>
  as.slice(0, 40).map((a) => a.getAttribute('href')),
);
await hover(`article a[href="${inner}"]`, { wait: 1200 });
const box = await page.evaluate(() =>
  document.querySelector('.lp-pop')?.getBoundingClientRect().toJSON(),
);
if (box) {
  const start = await page.evaluate(() => {
    const a = document.querySelector('a.is-previewed');
    const q = a.getClientRects()[0];
    return { x: q.x + 8, y: q.y + q.height / 2 };
  });
  // Diagonally down into the popup, through whatever is in between.
  await page.mouse.move(box.x + box.width / 2, box.y + 30, { steps: 12 });
  await sleep(400);
  const ps = await popups();
  check(
    'moving diagonally into the popup keeps it',
    ps.length === 1,
    `${ps.length} open, ${links.length} links around, from ${JSON.stringify(
      start,
    )}`,
  );
}
await away();

// 4. Section popup: a `#…` link shows that section.
await page.evaluate(() => {
  const h = document.querySelector('article h2');
  h.id = 'lp-test-section';
  const p = document.createElement('p');
  p.innerHTML =
    '<a id="lp-sec-link" href="#lp-test-section">see the section</a>';
  document.querySelector('article').prepend(p);
});
await sleep(400); // markLinks runs after the page changes
await hover('#lp-sec-link', { wait: 900 });
const sec = await popups();
check(
  'section popup shows the section',
  sec.length === 1 && sec[0].cls.includes('is-section'),
  sec[0]?.body,
);
await away();

// 5. Every link: the home page's lists and the header.
await go('/');
const home = await page.evaluate(() => ({
  marked: document.querySelectorAll('a[data-preview]').length,
  icons: [...document.querySelectorAll('a[data-preview]')].filter(
    (a) => !a.textContent.trim(),
  ).length,
  logo: !!document.querySelector('header a[href="/"][data-preview]'),
}));
check('home links are marked', home.marked > 50, `${home.marked}`);
check(
  'icon-only links and the logo are not',
  home.icons === 0 && !home.logo,
  JSON.stringify(home),
);
await hover('#projects li a[href*="github.com"]', { wait: 2500 });
const gh = await popups();
check(
  'GitHub project shows its repository',
  gh[0]?.cls.includes('is-github') && !gh[0].loading,
  gh[0]?.body,
);
await away();

// 6. Wikipedia.
await go('/series/data-structures/tree-data-structure');
const wiki = await page.$('article a[href*="wikipedia.org/wiki"]');
if (wiki) {
  await hover('article a[href*="wikipedia.org/wiki"]', { wait: 2500 });
  const w = await popups();
  check(
    'Wikipedia link shows its summary',
    w[0]?.cls.includes('is-wiki') && !!(await page.$('.lp-wiki')),
    w[0]?.body,
  );
  await away();
}

// 7. Dragging the title doesn't follow its link; double-click collapses.
await go('/2023-in-review');
await hover(`article a[href="${inner}"]`, { wait: 1500 });
const bar = await page.evaluate(() =>
  document.querySelector('.lp-title').getBoundingClientRect().toJSON(),
);
await page.mouse.move(bar.x + bar.width - 20, bar.y + bar.height / 2);
await page.mouse.down();
await page.mouse.move(bar.x + bar.width - 120, bar.y + 60, { steps: 6 });
await page.mouse.up();
await sleep(400);
check(
  'drag by the title stays on the page and pins',
  page.url().endsWith('/2023-in-review') &&
    (await popups())[0]?.cls.includes('is-pinned'),
  page.url(),
);
// The bar's empty middle, between the buttons and the title.
const gap = await page.evaluate(() => {
  const btns = [...document.querySelectorAll('.lp-pop .lp-bar button')];
  const title = document
    .querySelector('.lp-pop .lp-title')
    .getBoundingClientRect();
  const right = btns[btns.length - 1].getBoundingClientRect();
  return { x: (right.right + title.left) / 2, y: right.top + right.height / 2 };
});
await page.mouse.click(gap.x, gap.y, { clickCount: 2 });
await sleep(300);
check(
  'double-click on the bar collapses',
  !!(await page.$('.lp-pop.is-collapsed')),
);
await page.keyboard.down('Shift');
await page.keyboard.press('Escape');
await page.keyboard.up('Shift');

// 8. Phone: sheet, tap to open, swipe down to close.
await page.setViewport({
  width: 390,
  height: 844,
  isMobile: true,
  hasTouch: true,
});
await go('/2023-in-review');
await page.$eval(`article a[href="${inner}"]`, (a) =>
  a.scrollIntoView({ block: 'center' }),
);
await sleep(500);
const t = await page.$eval(`article a[href="${inner}"]`, (a) => {
  const q = a.getClientRects()[0];
  return { x: q.x + 8, y: q.y + q.height / 2 };
});
await page.touchscreen.tap(t.x, t.y);
await sleep(1500);
check(
  'tap opens a sheet, stays on the page',
  !!(await page.$('.lp-pop.is-sheet')) &&
    page.url().endsWith('/2023-in-review'),
);
const sheetBar = await page.evaluate(() =>
  document
    .querySelector('.lp-pop.is-sheet .lp-bar')
    ?.getBoundingClientRect()
    .toJSON(),
);
if (sheetBar) {
  const cdp = await page.createCDPSession();
  const x = sheetBar.x + sheetBar.width / 2;
  const y = sheetBar.y + 8;
  await cdp.send('Input.dispatchTouchEvent', {
    type: 'touchStart',
    touchPoints: [{ x, y }],
  });
  for (let i = 1; i <= 8; i++) {
    await cdp.send('Input.dispatchTouchEvent', {
      type: 'touchMove',
      touchPoints: [{ x, y: y + i * 20 }],
    });
  }
  await cdp.send('Input.dispatchTouchEvent', {
    type: 'touchEnd',
    touchPoints: [],
  });
  await sleep(500);
  check('swipe down closes the sheet', (await popups()).length === 0);
}
await page.setViewport({ width: 1280, height: 900 });

// 9. Settings: link previews off means no popups.
await go('/2023-in-review');
await page.evaluate(() => {
  const s = JSON.parse(localStorage.getItem('settings') || '{}');
  localStorage.setItem(
    'settings',
    JSON.stringify({ ...s, linkPreviews: false }),
  );
});
await go('/2023-in-review');
await hover(`article a[href="${inner}"]`, { wait: 900 });
check('turned off in Settings: no popup', (await popups()).length === 0);
await page.evaluate(() => {
  const s = JSON.parse(localStorage.getItem('settings') || '{}');
  localStorage.setItem(
    'settings',
    JSON.stringify({ ...s, linkPreviews: true }),
  );
});

await browser.close();
console.log(failures ? `\n${failures} failed` : '\nall passed');
process.exit(failures ? 1 : 0);
