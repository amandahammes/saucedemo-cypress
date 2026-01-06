import BurgerMenu from "../pages/BurgerMenu";

describe('realizar login SauceDemo', () => {
  beforeEach(() => {
    cy.visit(Cypress.env('url'));
    cy.loginSauceDemo();
  });

  it('Acessar página SauceDemo', () => {
    cy.location('pathname').should('be.equal', '/inventory.html');
    cy.contains('span', 'Products').should('be.visible');
  });

  it('Realizar logout', () => {
    BurgerMenu.elements.burger_menu().click();
    BurgerMenu.elements.logout_sidebar().click();
    cy.get('body').should('contain', 'Accepted usernames are:');
  });
});