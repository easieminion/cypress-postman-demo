import 'cypress-mochawesome-reporter/register';
import './commands';

// The demo site loads third-party scripts that sometimes throw errors.
// Those are not bugs in the app under test, so don't fail the test on them.
Cypress.on('uncaught:exception', () => false);
