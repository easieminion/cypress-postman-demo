// Contact form test: fill the form, attach a file and submit it.
import contact from '../support/pages/ContactPage';

describe('Contact us', () => {
  // TC18: Submitting the contact form with a file shows a success message.
  it('TC18 submits the contact form', () => {
    contact.visit();
    cy.fixture('contact').then((data) => contact.fill(data));
    contact.attach('cypress/fixtures/upload.txt');
    contact.submit();

    contact.successMessage().should('contain', 'Success! Your details have been submitted successfully.');
  });
});
