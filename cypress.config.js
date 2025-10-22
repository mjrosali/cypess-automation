const { defineConfig } = require("cypress");
const installLogsPrinter = require('cypress-terminal-report/src/installLogsPrinter');
require('dotenv').config();

module.exports = defineConfig({
  video: true,
  e2e: {
    baseUrl: "https://www.saucedemo.com/",
    setupNodeEvents(on, config) {
      // implement node event listeners here
      installLogsPrinter(on);
    },
  },
  env: {
    username: process.env.CYPRESS_username,
    password: process.env.CYPRESS_password
  },
});
