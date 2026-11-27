class LoginPage {
  visit() {
    cy.visit('/login');
  }

  login(email, password) {
    cy.get('[data-qa="login-email"]').clear().type(email);
    cy.get('[data-qa="login-password"]').clear().type(password, { log: false });
    cy.get('[data-qa="login-button"]').click();
  }

  loginError() {
    return cy.get('.login-form').contains('Your email or password is incorrect!');
  }

  startSignup(name, email) {
    cy.get('[data-qa="signup-name"]').type(name);
    cy.get('[data-qa="signup-email"]').type(email);
    cy.get('[data-qa="signup-button"]').click();
  }

  signupError() {
    return cy.get('.signup-form').contains('Email Address already exist!');
  }
}

export default new LoginPage();
