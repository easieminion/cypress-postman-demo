class ProductsPage {
  visit() {
    cy.visit('/products');
  }

  productCards() {
    return cy.get('.features_items .product-image-wrapper');
  }

  search(term) {
    cy.get('#search_product').clear().type(term);
    cy.get('#submit_search').click();
  }

  resultsTitle() {
    return cy.get('.features_items .title');
  }

  productNames() {
    return cy.get('.features_items .productinfo p');
  }

  openProduct(id) {
    cy.get(`a[href="/product_details/${id}"]`).click();
  }

  addToCart(id) {
    cy.get(`.productinfo a.add-to-cart[data-product-id="${id}"]`).click();
  }

  cartModal() {
    return cy.get('#cartModal');
  }

  continueShopping() {
    cy.get('#cartModal .close-modal').click();
  }

  viewCartFromModal() {
    cy.get('#cartModal a[href="/view_cart"]').click();
  }

  filterByBrand(brand) {
    cy.get('.brands-name').contains('a', brand).click();
  }
}

export default new ProductsPage();
