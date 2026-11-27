class CartPage {
  visit() {
    cy.visit('/view_cart');
  }

  rows() {
    return cy.get('#cart_info_table tbody tr');
  }

  row(productId) {
    return cy.get(`#product-${productId}`);
  }

  quantityOf(productId) {
    return this.row(productId).find('.cart_quantity button');
  }

  remove(productId) {
    this.row(productId).find('.cart_quantity_delete').click();
  }

  emptyMessage() {
    return cy.get('#empty_cart');
  }

  proceedToCheckout() {
    cy.contains('.check_out', 'Proceed To Checkout').click();
  }

  loginPromptModal() {
    return cy.get('#checkoutModal');
  }
}

export default new CartPage();
