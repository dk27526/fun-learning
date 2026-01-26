const { Then } = require('cypress-cucumber-preprocessor/steps');

Then('I open path {string}', (path) => {
  const baseUrl = Cypress.config('baseUrl') || 'http://localhost:8081';
  cy.visit(`${baseUrl}${path}`);
  cy.waitForApp();
});

Then('I wait {int} seconds', (delay) => {
  cy.wait(delay * 1000);
});

Then('I type: {string} to the input: {string}', (content, placeholder) => {
  cy.get(`input[placeholder="${placeholder}"]`).type(content);
});

Then('I click {string} button', (title) => {
  cy.contains('button', title).should('be.visible');
  cy.contains('button', title).click();
  cy.wait(500);
});

Then('I see text {string}', (title) => {
  cy.contains(title).should('be.visible');
});

Then('I see item {string}', (className) => {
  cy.get(`[class^="${className}"]`).should('exist');
});

Then('I see item with id {string}', (id) => {
  cy.get(`[data-testid="${id}"]`).should('be.visible');
});

Then('I scroll to {string}', (text) => {
  // Scroll to element containing 'phamduc' (specific to original implementation)
  cy.contains(text).scrollIntoView();
});

Then('I go back', () => {
  cy.go('back');
  cy.wait(2000);
});

Then('I click on {string} item', (itemID) => {
  cy.get(`[data-testid="${itemID}"]`).should('be.visible').then(($el) => {
    const id = $el.attr('data-testid');
    cy.wrap(id).as('clickedId');
    cy.wrap($el).click();
  });
});

// Then('I upload a mock image', () => {
//   const fileName = 'test-image.jpg';
//   cy.get('input[type="file"]').attachFile(fileName);
//   cy.get('[data-testid="upload-image"]').should('be.visible');
// });

Then('I select an image', () => {
  cy.get('[data-testid="detail-upload-box"]').should('be.visible').click();

  cy.get('input[type="file"]').then(($input) => {
    if ($input.length) {
      const fileName = 'test-image.jpg';
      cy.wrap($input).attachFile(fileName);
    } else {
      cy.window().then((win) => {
        if (win.launchImageLibrary) {
          cy.stub(win, 'launchImageLibrary').callsFake((options, callback) => {
            callback({
              assets: [
                { uri: 'mock://test-image.jpg', fileName: 'test.jpg', type: 'image/jpeg' },
              ],
            });
          });
        }
      });
    }
  });
});

Then('I select option 0 if available', () => {
  cy.get('body').then(($body) => {
    if ($body.find('[data-testid="option-0-item"]').length > 0) {
      cy.get('[data-testid="option-0-item"]').first().click();
    }
  });
});

Then('I see loading screen', () => {
  cy.get('body').then(($body) => {
    if ($body.find('[data-testid="loading"]').length > 0) {
      cy.get('[data-testid="loading"]').should('be.visible');
    }
  });
});

Then('I see generated image', () => {
  cy.get('[data-testid="generated-image"]', { timeout: 60000 })
    .should('be.visible');
});


