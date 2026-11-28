class HomePage {
  visit() {
    cy.visit('/');
  }

  logo() {
    return cy.get('img[alt="Website for automation practice"]');
  }

  nav(linkText) {
    return cy.get('.shop-menu').contains('a', linkText);
  }

  loggedInAs() {
    return cy.get('.shop-menu').contains('Logged in as');
  }

  subscribe(email) {
    cy.get('#footer').scrollIntoView();
    cy.get('#susbscribe_email').type(email); // "susbscribe" is the site's own spelling
    cy.get('#subscribe').click();
  }

  subscribeSuccess() {
    return cy.get('#success-subscribe');
  }
}

export default new HomePage();
