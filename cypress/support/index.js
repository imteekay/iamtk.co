import './commands';

// Link popups preload outside pages in frames. Real ones go through Cypress's proxy
// and crash the browser's renderer, or trip its page-load check, when a page
// unloads. So specs run with link previews off (the Settings switch), unless they
// test them: `Cypress.env('linkPreviews', true)`. And tests shouldn't depend on the
// network: every request to another host gets an empty answer.
Cypress.on('window:before:load', (win) => {
  if (!Cypress.env('linkPreviews'))
    win.localStorage.setItem(
      'settings',
      JSON.stringify({ linkPreviews: false }),
    );
});

beforeEach(() => {
  cy.intercept(
    { url: /^https?:\/\/(?!localhost)/ },
    { statusCode: 200, headers: { 'content-type': 'text/plain' }, body: '' },
  );
});
