// Jest configuration. Browser scripts run in jsdom, an emulated browser window.
// Coverage threshold follows the success criterion of docs/test_plan.docx (>= 60 %).
module.exports = {
  testEnvironment: "jsdom",
  roots: ["<rootDir>/tests"],
  collectCoverageFrom: ["src/js/catalog/**/*.js"],
  coverageReporters: ["text", "text-summary"],
  coverageThreshold: {
    global: { statements: 60, branches: 60, functions: 60, lines: 60 },
  },
};
