class SignupPage {
  fillAccountDetails(user) {
    cy.get(user.title === 'Mr' ? '#id_gender1' : '#id_gender2').check();
    cy.get('[data-qa="password"]').type(user.password, { log: false });
    cy.get('[data-qa="days"]').select(user.birth_date);
    cy.get('[data-qa="months"]').select(Number(user.birth_month)); // select by index: 1 = January
    cy.get('[data-qa="years"]').select(user.birth_year);
    cy.get('#newsletter').check();
    cy.get('#optin').check();
    cy.get('[data-qa="first_name"]').type(user.firstname);
    cy.get('[data-qa="last_name"]').type(user.lastname);
    cy.get('[data-qa="company"]').type(user.company);
    cy.get('[data-qa="address"]').type(user.address1);
    cy.get('[data-qa="address2"]').type(user.address2);
    cy.get('[data-qa="country"]').select(user.country);
    cy.get('[data-qa="state"]').type(user.state);
    cy.get('[data-qa="city"]').type(user.city);
    cy.get('[data-qa="zipcode"]').type(user.zipcode);
    cy.get('[data-qa="mobile_number"]').type(user.mobile_number);
  }

  submit() {
    cy.get('[data-qa="create-account"]').click();
  }

  accountCreated() {
    return cy.get('[data-qa="account-created"]');
  }

  continue() {
    cy.get('[data-qa="continue-button"]').click();
  }
}

export default new SignupPage();
