# Cypress E2E Testing with Cucumber

This directory contains end-to-end tests for the Kids App application using Cypress and Cucumber.

## Setup

1. Install dependencies:
```bash
cd frontend/cypress
yarn install
```

2. Make sure your Expo web app is running:
```bash
cd frontend
yarn web
```

The app should be running on `http://localhost:8081` (default Expo web port).

## Running Tests

### Open Cypress Test Runner (Interactive Mode)
```bash
yarn test:open
# or
yarn cypress:open
```

### Run Tests Headlessly
```bash
yarn test
# or
yarn cypress:run
```

## Project Structure

```
cypress/
├── cypress/
│   ├── e2e/                    # Feature files and step definitions
│   │   ├── *.feature           # Gherkin feature files
│   │   └── step_definitions/   # Step definition implementations
│   ├── fixtures/               # Test data fixtures
│   └── support/                # Support files
│       ├── commands.js         # Custom Cypress commands
│       └── e2e.js             # Global configuration
├── cypress.config.js          # Cypress configuration
├── .cucumberrc.json           # Cucumber preprocessor configuration
└── package.json
```

## Writing Tests

### Feature Files
Feature files use Gherkin syntax and are located in `cypress/e2e/`. Example:

```gherkin
Feature: User Login
  Scenario: Successful login
    Given I am on the home page
    When I navigate to the login page
    And I enter valid email "user@example.com"
    And I enter valid password "password123"
    And I click the login button
    Then I should be redirected to the dashboard
```

### Step Definitions
Step definitions are located in `cypress/e2e/step_definitions/`. They implement the steps defined in feature files.

Example:
```javascript
import { Given, When, Then } from 'cypress-cucumber-preprocessor/steps';

When('I navigate to the login page', () => {
  cy.visit('/login');
});
```

## Custom Commands

Custom Cypress commands are defined in `cypress/support/commands.js`. Available commands:

- `cy.waitForApp()` - Wait for the app to be ready
- `cy.login(email, password)` - Login helper (needs implementation)
- `cy.logout()` - Logout helper (needs implementation)

## Configuration

- **Base URL**: `http://localhost:8081` (Expo web default)
- **Viewport**: 1280x720
- **Timeouts**: 10 seconds for commands and requests

To change the base URL, update `cypress.config.js`.

## Notes

- Make sure your Expo web app is running before executing tests
- Adjust selectors in step definitions to match your actual app structure
- Update custom commands based on your authentication flow
- Screenshots are automatically taken on test failures

