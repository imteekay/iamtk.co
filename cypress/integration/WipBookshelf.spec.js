describe('WIP bookshelf', () => {
  it('lets readers browse and dismiss summaries without WebGL', () => {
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
    cy.contains('button', 'Braiding Sweetgrass').click();
    cy.focused().should('have.text', 'Braiding Sweetgrass');
    cy.get('ul[aria-label="Books"] + div #selected-book').should(
      'have.text',
      'Braiding Sweetgrass',
    );
    cy.contains('Robin Wall Kimmerer').should('be.visible');
    cy.contains('button', 'Return to shelf').click();
    cy.get('#selected-book').should('not.exist');
    cy.focused().should('have.text', 'Braiding Sweetgrass');
  });
});
