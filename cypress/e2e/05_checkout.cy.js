// Checkout tests: a guest must log in first, and a logged-in user can place an order.
import products from '../support/pages/ProductsPage';
import cart from '../support/pages/CartPage';
import checkout from '../support/pages/CheckoutPage';

describe('Checkout', () => {
  // TC16: A guest who clicks "Proceed To Checkout" is asked to register or log in.
  it('TC16 asks a guest to log in before checkout', () => {
    products.visit();
    products.addToCart(1);
    products.viewCartFromModal();
    cart.proceedToCheckout();

    cart.loginPromptModal().should('be.visible');
  });

  // TC17: A logged-in user buys a product and sees "Order Placed!".
  it('TC17 places an order', () => {
    // Create a user through the API and log in with it.
    cy.apiCreateUser(`checkout.${Date.now()}@example.com`).then((user) => {
      cy.loginViaUi(user.email, user.password);

      // Add a product and go to checkout.
      products.visit();
      products.addToCart(1);
      products.viewCartFromModal();
      cart.proceedToCheckout();

      // The delivery address should be the one the user signed up with.
      checkout.deliveryAddress().should('contain', user.address1);
      checkout.placeOrder();

      // Pay with the test card from fixtures/payment.json.
      cy.fixture('payment').then((card) => checkout.pay(card));
      checkout.orderPlaced().should('contain', 'Order Placed!');

      // Clean up the test user.
      cy.apiDeleteUser(user.email, user.password);
    });
  });
});
