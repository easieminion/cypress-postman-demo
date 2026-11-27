class ContactPage {
  visit() {
    cy.visit('/contact_us');
  }

  fill(contact) {
    cy.get('[data-qa="name"]').type(contact.name);
    cy.get('[data-qa="email"]').type(contact.email);
    cy.get('[data-qa="subject"]').type(contact.subject);
    cy.get('[data-qa="message"]').type(contact.message);
  }

  attach(fixturePath) {
    cy.get('input[name="upload_file"]').selectFile(fixturePath);
  }

  submit() {
    // The site shows a browser confirm() dialog; Cypress accepts it automatically.
    cy.get('[data-qa="submit-button"]').click();
  }

  successMessage() {
    return cy.get('.contact-form .status.alert-success');
  }
}

export default new ContactPage();
