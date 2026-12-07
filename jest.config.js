// Jest configuration. Browser scripts run in jsdom, an emulated browser window.
// Coverage threshold follows the success criterion of docs/test_plan.docx (>= 60 %).
module.exports = {
  testEnvironment: "jsdom",
  roots: ["<rootDir>/tests"],
  collectCoverageFrom: ["src/js/catalog/**/*.js"],
  // text for the terminal; lcov writes coverage/lcov.info and an HTML report that CI saves as an artifact
  coverageReporters: ["text", "text-summary", "lcov"],
  coverageThreshold: {
    global: { statements: 60, branches: 60, functions: 60, lines: 60 },
  },
};
