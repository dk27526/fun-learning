// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************

/**
 * Custom command to wait for the app to be ready
 * @example cy.waitForApp()
 */
Cypress.Commands.add('waitForApp', () => {
  cy.get('body').should('be.visible');
  // Add any specific selectors that indicate your app is loaded
  // cy.get('[data-testid="app-root"]').should('be.visible');
});

/**
 * Custom command to login (adjust based on your auth flow)
 * @example cy.login('user@example.com', 'password')
 */
Cypress.Commands.add('login', (email, password) => {
  // Implement your login flow here
  // This is a placeholder - adjust based on your app's authentication
  cy.visit('/');
  // Add your login steps
});

/**
 * Custom command to logout
 * @example cy.logout()
 */
Cypress.Commands.add('logout', () => {
  // Implement your logout flow here
  // This is a placeholder - adjust based on your app's logout
});

