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

// Import commands.js using CommonJS syntax:
require('./commands');
import 'cypress-file-upload';

// Hide fetch/XHR requests from command log
Cypress.on('uncaught:exception', (err, runnable) => {
  // returning false here prevents Cypress from
  // failing the test
  // You may want to handle specific errors differently
  
  // Ignore ResizeObserver errors (common in web apps)
  if (err.message.includes('ResizeObserver loop limit exceeded')) {
    return false;
  }
  
  // Ignore React Native Purchases errors on web platform
  // (setLogHandler and other methods are not supported on web)
  if (err.message.includes('setLogHandler is not supported on web platform') ||
      err.message.includes('is not supported on web platform')) {
    return false;
  }
  
  // Ignore RevenueCat/Purchases API key errors on web platform
  // (Web Billing API key may not be configured for testing)
  if (err.message.includes('Invalid API key') ||
      err.message.includes('Use your Web Billing API key')) {
    return false;
  }
  
  // Ignore unhandled promise rejections from React Native libraries on web
  if (err.message.includes('unhandled promise rejection') && 
      (err.message.includes('web platform') || 
       err.message.includes('Invalid API key'))) {
    return false;
  }
  
  return true;
});

