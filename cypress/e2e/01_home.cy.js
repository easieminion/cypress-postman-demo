// Home page tests: the page loads, the header links work, and the newsletter signup works.
import home from '../support/pages/HomePage';

describe('Home page', () => {
  // Start every test on the home page.
  beforeEach(() => home.visit());

  // TC01: The home page opens and shows the logo and some products.
  it('TC01 loads the home page', () => {
    home.logo().should('be.visible');
    cy.get('.features_items .product-image-wrapper').should('have.length.greaterThan', 0);
  });

  // TC02: Clicking "Products" in the header opens the products page.
  it('TC02 opens the products page from the header', () => {
    home.nav('Products').click();
    cy.url().should('include', '/products');
  });

  // TC03: Entering an email in the footer subscribes it to the newsletter.
  it('TC03 subscribes to the newsletter', () => {
    home.subscribe('newsletter.demo@example.com');
    home.subscribeSuccess().should('contain', 'You have been successfully subscribed!');
  });
});
