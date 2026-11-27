const { defineConfig } = require('cypress');

module.exports = defineConfig({
  reporter: 'cypress-mochawesome-reporter',
  reporterOptions: {
    reportDir: 'reports/ui',
    reportPageTitle: 'AutomationExercise UI Tests',
    charts: true,
    embeddedScreenshots: true,
    inlineAssets: true,
  },
  e2e: {
    baseUrl: 'https://automationexercise.com',
    viewportWidth: 1366,
    viewportHeight: 768,
    defaultCommandTimeout: 10000,
    pageLoadTimeout: 60000,
    retries: { runMode: 1, openMode: 0 },
    video: true, // records a demo video of each spec into cypress/videos
    videoCompression: 32,
    // The site serves third-party ads that slow pages down and cover buttons. Block them.
    blockHosts: ['*googlesyndication.com', '*doubleclick.net', '*googleadservices.com', '*google-analytics.com'],
    setupNodeEvents(on, config) {
      require('cypress-mochawesome-reporter/plugin')(on);
      return config;
    },
  },
});
