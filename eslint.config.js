// ESLint configuration (flat config).
// Quality thresholds follow the code metrics norms of LR 7, table 7.1:
// cyclomatic complexity <= 10, function length <= 20 lines, nesting depth <= 3.
const js = require("@eslint/js");

const browserGlobals = {
  window: "readonly",
  document: "readonly",
  Option: "readonly",
  getComputedStyle: "readonly",
  console: "readonly",
};

module.exports = [
  js.configs.recommended,
  {
    files: ["src/**/*.js"],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "script",
      globals: browserGlobals,
    },
    rules: {
      complexity: ["error", 10],
      "max-lines-per-function": ["error", { max: 20, skipBlankLines: true, skipComments: true }],
      "max-depth": ["error", 3],
      "max-params": ["error", 3],
      "no-magic-numbers": ["warn", { ignore: [0, 1], ignoreArrayIndexes: true }],
      eqeqeq: ["error", "always", { null: "ignore" }],
    },
  },
  {
    // Test data and expected values are clearer as literals.
    files: ["src/tests/**/*.js", "src/js/data/**/*.js"],
    rules: {
      "no-magic-numbers": "off",
    },
  },
  {
    // Jest tests run in Node.js with an emulated browser window (jsdom).
    files: ["tests/**/*.js"],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "commonjs",
      globals: {
        ...browserGlobals,
        Event: "readonly",
        require: "readonly",
        module: "writable",
        __dirname: "readonly",
        describe: "readonly",
        test: "readonly",
        expect: "readonly",
        beforeAll: "readonly",
        beforeEach: "readonly",
      },
    },
    rules: {
      // describe blocks group many short tests; expected values are clearer as literals.
      "max-lines-per-function": "off",
      "no-magic-numbers": "off",
    },
  },
];
