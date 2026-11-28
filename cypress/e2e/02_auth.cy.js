// Account tests: sign up, log in, log out and the error messages for bad input.
import home from '../support/pages/HomePage';
import login from '../support/pages/LoginPage';
import signup from '../support/pages/SignupPage';

describe('Signup and login', () => {
  // TC04: A new user fills in the signup form, gets an account, and then deletes it.
  it('TC04 registers a new user', () => {
    cy.fixture('user').then((user) => {
      const email = `signup.${Date.now()}@example.com`; // new email every run

      login.visit();
      login.startSignup(user.name, email);
      signup.fillAccountDetails(user);
      signup.submit();
      signup.accountCreated().should('have.text', 'Account Created!');

      signup.continue();
      home.loggedInAs().should('contain', user.name);

      // Clean up: delete the account we just made.
      home.nav('Delete Account').click();
      cy.get('[data-qa="account-deleted"]').should('have.text', 'Account Deleted!');
    });
  });

  describe('with an existing user', () => {
    let user;

    // Before these tests, create one user through the API (faster than the signup form).
    before(() => {
      cy.apiCreateUser(`login.${Date.now()}@example.com`).then((u) => (user = u));
    });

    // After these tests, delete that user so no test data is left behind.
    after(() => cy.apiDeleteUser(user.email, user.password));

    // TC05: The correct email and password log the user in.
    it('TC05 logs in with valid credentials', () => {
      login.visit();
      login.login(user.email, user.password);
      home.loggedInAs().should('contain', user.name);
    });

    // TC06: A wrong password shows an error message.
    it('TC06 shows an error for a wrong password', () => {
      login.visit();
      login.login(user.email, 'WrongPassword!');
      login.loginError().should('be.visible');
    });

    // TC07: Logging out takes the user back to the login page.
    it('TC07 logs out', () => {
      cy.loginViaUi(user.email, user.password);
      home.nav('Logout').click();
      cy.url().should('include', '/login');
    });

    // TC08: Signing up with an email that is already registered shows an error.
    it('TC08 blocks signup with an existing email', () => {
      login.visit();
      login.startSignup(user.name, user.email);
      login.signupError().should('be.visible');
    });
  });
});
