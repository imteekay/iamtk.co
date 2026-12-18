import { postsList } from 'cypress/helpers/postsList';
import { seriesList } from 'cypress/helpers/seriesList';

describe('Home', () => {
  it('verifies links and content', () => {
    cy.viewport('iphone-x');
    cy.visit('/');

    cy.contains('TK Kinoshita').should('exist');

    // The home page lists only the latest items; every post is on /writings.
    postsList.forEach(({ title }) => {
      cy.visit('/writings');
      cy.get('#writings').within(() => {
        cy.contains(title).should('exist');
        cy.contains(title).click();
      });

      // Back links point to the parent page (e.g. a series post goes back
      // to /series), so check it exists, then move on.
      cy.get('[data-testid="home-link"]').should('be.visible');
    });
  });

  it('verifies series content', () => {
    cy.viewport('iphone-x');
    cy.visit('/');

    seriesList.forEach(({ title }) => {
      cy.get('#series').within(() => {
        cy.contains(title).should('exist');
        cy.contains(title).click();
      });

      // Back links point to the parent page (e.g. a series post goes back
      // to /series), so check it exists, then return home directly.
      cy.get('[data-testid="home-link"]').should('be.visible');
      cy.visit('/');
    });
  });
});
