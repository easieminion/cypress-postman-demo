// Cart tests: add products, set a quantity, and remove a product.
import products from '../support/pages/ProductsPage';
import details from '../support/pages/ProductDetailsPage';
import cart from '../support/pages/CartPage';

describe('Cart', () => {
  // TC13: Adding two products puts both of them in the cart.
  it('TC13 adds two products to the cart', () => {
    products.visit();
    products.addToCart(1);
    products.continueShopping();
    products.addToCart(2);
    products.viewCartFromModal();

    cart.rows().should('have.length', 2);
  });

  // TC14: Choosing quantity 4 on the details page shows 4 in the cart.
  it('TC14 adds a product with a quantity of 4', () => {
    cy.visit('/product_details/3');
    details.setQuantity(4);
    details.addToCart();
    products.viewCartFromModal();

    cart.quantityOf(3).should('have.text', '4');
  });

  // TC15: Removing the only product leaves the cart empty.
  it('TC15 removes a product from the cart', () => {
    products.visit();
    products.addToCart(1);
    products.viewCartFromModal();
    cart.remove(1);

    cart.emptyMessage().should('be.visible');
  });
});
