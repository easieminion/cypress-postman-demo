class ProductDetailsPage {
  info() {
    return cy.get('.product-information');
  }

  name() {
    return cy.get('.product-information h2');
  }

  setQuantity(qty) {
    cy.get('#quantity').clear().type(String(qty));
  }

  addToCart() {
    cy.get('.product-information button.cart').click();
  }
}

export default new ProductDetailsPage();
