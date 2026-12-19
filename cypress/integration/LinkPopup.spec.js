// Link popups (Base/components/LinkPopup). Hover is simulated with the pointer and
// mouse events the popups listen to; touch with pointerType "touch".

const POST = '/2023-in-review';
const INNER = '/i-read-47-books-in-the-first-6-months-of-2023-now-what';
const OUTSIDE = 'https://teekay.substack.com/';

// Any scroll event turns hover off and cancels a popup that is about to open. After
// scrollIntoView the page keeps scrolling a little while images load and shift the
// layout, so wait until the scrolling has been quiet for a moment before hovering.
const settleScroll = () =>
  cy.window().then(
    (win) =>
      new Promise((resolve) => {
        let t;
        const done = () => {
          win.removeEventListener('scroll', quiet);
          resolve();
        };
        const quiet = () => {
          clearTimeout(t);
          t = setTimeout(done, 400);
        };
        win.addEventListener('scroll', quiet, { passive: true });
        quiet();
      }),
  );

const hover = (sel) => {
  cy.get(sel).first().scrollIntoView();
  settleScroll();
  return cy
    .get(sel)
    .first()
    .trigger('pointermove', { pointerType: 'mouse' })
    .trigger('mouseover');
};

// The click that ends a finger's tap. Not cy.click(): that presses with a mouse
// pointer first, which says the finger is gone. A MouseEvent so a link follows it.
const TAP_CLICK = { eventConstructor: 'MouseEvent', detail: 1 };

const open = () => cy.get('.lp-pop:not(.is-leaving)');

describe('Link popups', () => {
  before(() => Cypress.env('linkPreviews', true));
  after(() => Cypress.env('linkPreviews', false));
  beforeEach(() => cy.viewport(1280, 900));

  it('shows a page of this site, with its article', () => {
    cy.visit(POST);
    hover(`article a[href="${INNER}"]`);
    open().should('have.class', 'is-page');
    cy.get('.lp-pop .lp-article', { timeout: 15000 }).should('exist');
    cy.get('a.is-previewed').should('have.length', 1);
    cy.get('body').type('{esc}');
    open().should('not.exist');
  });

  it('shows a card for an outside link, with its logo in the title bar', () => {
    cy.visit(POST);
    cy.get(`article a[href="${OUTSIDE}"]`).should('have.attr', 'data-icon');
    hover(`article a[href="${OUTSIDE}"]`);
    open().should('have.class', 'is-card');
    cy.get('.lp-pop .lp-card-title').should('not.be.empty');
    cy.get('.lp-pop .lp-title .lp-mk').should('exist');
  });

  it('opens popups from links inside a popup, and keeps a pinned child', () => {
    cy.visit(POST);
    hover(`article a[href="${INNER}"]`);
    cy.get('.lp-pop .lp-body a[data-preview]', { timeout: 15000 })
      .first()
      .trigger('pointermove', { pointerType: 'mouse' })
      .trigger('mouseover');
    cy.get('.lp-pop.is-nested').should('exist');
    open().should('have.length', 2);
    cy.get('.lp-pop.is-nested .lp-bar button[aria-label="Pin"]').click();
    // A pinned popup is no longer nested in its parent, and its unpinned parent
    // goes away on its own (so there is no parent button to click: it detaches).
    open().should('have.length', 1).and('have.class', 'is-pinned');
    cy.get('body').type('{shift}{esc}');
    open().should('not.exist');
  });

  it('shows a section for a #link', () => {
    cy.visit(POST);
    cy.get('article h2')
      .first()
      .then(($h) => {
        $h.attr('id', 'lp-test-section');
        $h.closest('article').prepend(
          '<p><a id="lp-sec" href="#lp-test-section">the section</a></p>',
        );
      });
    cy.get('#lp-sec[data-preview="s"]').should('exist');
    hover('#lp-sec');
    open().should('have.class', 'is-section');
  });

  it('marks the home page links, not the icons or the logo', () => {
    cy.visit('/');
    cy.get('#main li a[data-preview]').should('have.length.greaterThan', 10);
    cy.get('header a[href="/"]').should('not.have.attr', 'data-preview');
  });

  it('does not preview the header links', () => {
    cy.visit('/');
    cy.get('#main li a[data-preview]').should('have.length.greaterThan', 10);
    cy.get('header nav a').should('have.length.greaterThan', 4);
    cy.get('header a[data-preview]').should('not.exist');
    hover('header nav a[href="/writings"]');
    // eslint-disable-next-line cypress/no-unnecessary-waiting -- nothing to wait on: no popup should appear
    cy.wait(600);
    cy.get('.lp-pop').should('not.exist');
  });

  it('pins and maximizes, and collapses on a double-click of the bar', () => {
    cy.visit(POST);
    hover(`article a[href="${INNER}"]`);
    cy.get('.lp-bar button[aria-label="Pin"]').click();
    open().should('have.class', 'is-pinned');
    cy.get('.lp-bar button[aria-label="Maximize"]').click();
    open().should('have.class', 'is-max');
    cy.get('.lp-bar button[aria-label="Restore"]').click();
    cy.get('.lp-bar').dblclick(60, 10);
    open().should('have.class', 'is-collapsed');
  });

  it('touch: first tap opens a sheet, a tap outside closes it, a second tap follows', () => {
    cy.viewport(390, 844);
    cy.visit(POST);
    const link = `article a[href="${INNER}"]`;
    cy.get(link)
      .first()
      .scrollIntoView()
      .trigger('pointerdown', {
        pointerType: 'touch',
        clientX: 10,
        clientY: 10,
      })
      .trigger('pointerup', { pointerType: 'touch', clientX: 10, clientY: 10 })
      .trigger('click', TAP_CLICK);
    cy.location('pathname').should('eq', POST);
    cy.get('.lp-pop.is-sheet').should('exist');
    cy.get('article p')
      .first()
      .trigger('pointerdown', {
        pointerType: 'touch',
        clientX: 50,
        clientY: 50,
      })
      .trigger('pointerup', { pointerType: 'touch', clientX: 50, clientY: 50 });
    open().should('not.exist');
    cy.get(link)
      .first()
      .trigger('pointerdown', { pointerType: 'touch' })
      .trigger('pointerup', { pointerType: 'touch' })
      .trigger('click', TAP_CLICK);
    open().should('exist');
    // The second tap follows the link: the page doesn't cancel its click. The test
    // cancels it itself; Cypress can't follow a link away from a page with an open
    // sheet (it reports a cross-origin error on the page load).
    cy.document().then((doc) =>
      doc.addEventListener(
        'click',
        (e) => {
          Cypress.env('tapFollowed', !e.defaultPrevented);
          e.preventDefault();
        },
        { once: true },
      ),
    );
    cy.get(link)
      .first()
      .trigger('pointerdown', { pointerType: 'touch' })
      .trigger('click', TAP_CLICK);
    cy.wrap(null).should(() => expect(Cypress.env('tapFollowed')).to.eq(true));
  });

  it('turns off from Settings', () => {
    cy.visit(POST, {
      onBeforeLoad: (win) =>
        win.localStorage.setItem(
          'settings',
          JSON.stringify({ linkPreviews: false }),
        ),
    });
    hover(`article a[href="${INNER}"]`);
    // eslint-disable-next-line cypress/no-unnecessary-waiting -- nothing to wait on: no popup should appear
    cy.wait(600);
    cy.get('.lp-pop').should('not.exist');
  });
});
