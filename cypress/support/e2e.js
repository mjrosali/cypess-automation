// ***********************************************************
// This example support/e2e.js is processed and
// loaded automatically before your test files.
//
// This is a great place to put global configuration and
// behavior that modifies Cypress.
//
// You can change the location of this file or turn off
// automatically serving support files with the
// 'supportFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************

// Import commands.js using ES2015 syntax:
import './commands'

after(() => {
  // Wait briefly to ensure the UI settles before capturing
  cy.wait(500);

  // Derive the current spec name (like login.cy.js or products.cy.js)
  const specName = Cypress.spec.name.replace(/\.[^/.]+$/, ''); // remove extension

  // Take one screenshot at the end of the spec
  cy.screenshot(`FINAL_${specName}`, { overwrite: true });
});