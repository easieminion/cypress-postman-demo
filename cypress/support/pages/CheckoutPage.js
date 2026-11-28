class CheckoutPage {
  deliveryAddress() {
    return cy.get('#address_delivery');
  }

  addComment(text) {
    cy.get('textarea[name="message"]').type(text);
  }

  placeOrder() {
    cy.contains('a', 'Place Order').click();
  }

  pay(card) {
    cy.get('[data-qa="name-on-card"]').type(card.nameOnCard);
    cy.get('[data-qa="card-number"]').type(card.cardNumber);
    cy.get('[data-qa="cvc"]').type(card.cvc);
    cy.get('[data-qa="expiry-month"]').type(card.expiryMonth);
    cy.get('[data-qa="expiry-year"]').type(card.expiryYear);
    cy.get('[data-qa="pay-button"]').click();
  }

  orderPlaced() {
    return cy.get('[data-qa="order-placed"]');
  }
}

export default new CheckoutPage();
