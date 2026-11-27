// Product tests: list, search, details page and brand filter.
import products from '../support/pages/ProductsPage';
import details from '../support/pages/ProductDetailsPage';

describe('Products', () => {
  // Start every test on the products page.
  beforeEach(() => products.visit());

  // TC09: The products page shows a list of products.
  it('TC09 lists all products', () => {
    cy.contains('All Products').should('be.visible');
    products.productCards().should('have.length.greaterThan', 0);
  });

  // TC10: Searching for "Top" shows the search results.
  it('TC10 searches for a product', () => {
    products.search('Top');
    products.resultsTitle().should('contain', 'Searched Products');
    products.productNames().first().should('contain', 'Top');
  });

  // TC11: Clicking "View Product" opens the details page with name, price and brand.
  it('TC11 opens a product detail page', () => {
    products.openProduct(1);
    details.name().should('be.visible');
    details.info().should('contain', 'Rs.').and('contain', 'Brand:');
  });

  // TC12: Clicking a brand in the sidebar shows only that brand's products.
  it('TC12 filters products by brand', () => {
    products.filterByBrand('Polo');
    products.resultsTitle().should('contain', 'Brand - Polo Products');
  });
});
