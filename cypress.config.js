const { defineConfig } = require("cypress");

module.exports = defineConfig({
  viewportWidth: 1440,
  viewportHeight: 900,

  reporter: 'mocha-junit-reporter',
  
  reporterOptions: {
    mochaFile: 'cypress/reports/junit/TEST-results.xml'
  },

  e2e: {
    setupNodeEvents(on, config) {
      return config
    },
  },

  env: {
    url: 'https://www.saucedemo.com/',
  },
});