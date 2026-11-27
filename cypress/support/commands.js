// Custom Cypress commands shared by the tests.
// The user helpers call the site's API (the same API the Postman tests check),
// which is much faster than filling in the signup form for every test.

const API = 'https://automationexercise.com/api';

// Create a user through the API with the details in fixtures/user.json.
// Returns the user's details so the test can log in with them.
Cypress.Commands.add('apiCreateUser', (email) => {
  return cy.fixture('user').then((user) => {
    return cy
      .request({ method: 'POST', url: `${API}/createAccount`, form: true, body: { ...user, email } })
      .then(() => ({ ...user, email }));
  });
});

// Delete a user through the API (used to clean up after a test).
Cypress.Commands.add('apiDeleteUser', (email, password) => {
  cy.request({ method: 'DELETE', url: `${API}/deleteAccount`, form: true, body: { email, password } });
});

// Log in through the login page.
Cypress.Commands.add('loginViaUi', (email, password) => {
  cy.visit('/login');
  cy.get('[data-qa="login-email"]').type(email);
  cy.get('[data-qa="login-password"]').type(password, { log: false });
  cy.get('[data-qa="login-button"]').click();
});
