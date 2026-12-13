describe('WIP bookshelf', () => {
  it('lets readers browse and dismiss review summaries without WebGL', () => {
    cy.viewport('iphone-x');
    cy.visit('/wip-bookshelf', {
      onBeforeLoad(win) {
        const getContext = win.HTMLCanvasElement.prototype.getContext;
        win.HTMLCanvasElement.prototype.getContext = function (type, ...args) {
          return /webgl/i.test(type)
            ? null
            : getContext.call(this, type, ...args);
        };
      },
    });

    cy.get('meta[name="robots"]').should(
      'have.attr',
      'content',
      'noindex,follow',
    );
    cy.contains('The 3D shelf is unavailable').should('be.visible');
    cy.get('canvas[aria-label="3D bookshelf"]').should('not.exist');
    cy.contains('Browse book titles').should('not.exist');
    cy.get('ul[aria-label="Books"] button').should(($buttons) => {
      expect(
        $buttons.toArray().map((button) => button.textContent),
      ).to.deep.equal([
        'Deep Work',
        '10x Is Easier Than 2x',
        '14 Habits of Highly Productive Developers',
        'The Intelligence Trap',
        'Discipline is Destiny',
        'What I Talk about When I Talk about Running',
        'Atomic Habits',
        'The Effective Engineer',
        'The Art of Learning',
        'Writing an Interpreter in Go',
      ]);
    });
    cy.contains('button', 'Atomic Habits').click();
    cy.focused().should('have.text', 'Atomic Habits');
    cy.get('#selected-book').should('have.text', 'Atomic Habits');
    cy.contains('James Clear').should('be.visible');
    cy.contains(
      'James Clear shifts the focus from ambitious goals to small behaviors you can repeat.',
    ).should('be.visible');
    cy.contains('a', 'Read the full review').should(
      'have.attr',
      'href',
      '/bookshelf/atomic-habits',
    );
    cy.contains('button', 'Return to shelf').click();
    cy.get('#selected-book').should('not.exist');
    cy.focused().should('have.text', 'Atomic Habits');

    cy.contains('button', 'The Art of Learning').click();
    cy.get('#selected-book').should('have.text', 'The Art of Learning');
    cy.contains('Josh Waitzkin draws on his experience').should('be.visible');
    cy.contains('a', 'Read the essay').should(
      'have.attr',
      'href',
      '/essays/the-art-of-learning',
    );

    cy.contains('button', 'Writing an Interpreter in Go').click();
    cy.get('#selected-book').should(
      'have.text',
      'Writing an Interpreter in Go',
    );
    cy.contains('Thorsten Ball teaches how interpreters work').should(
      'be.visible',
    );
    cy.contains('a', 'Read the series').should(
      'have.attr',
      'href',
      '/series/building-an-interpreter',
    );
  });
});
