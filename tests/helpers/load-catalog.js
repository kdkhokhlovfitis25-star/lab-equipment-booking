// Loads catalog scripts into the jsdom window of the current test file.
// The scripts are classic browser scripts, not modules: each one adds its functions to window.LabKit.
const path = require("path");

const SRC = path.join(__dirname, "..", "..", "src");

/**
 * Runs the given scripts from src/ in order and returns the LabKit namespace.
 * @param {...string} files paths relative to src/, for example "js/catalog/filter.js"
 * @returns {object} window.LabKit with data and catalog
 */
function loadCatalog(...files) {
  files.forEach((file) => require(path.join(SRC, file)));
  return window.LabKit;
}

module.exports = { SRC, loadCatalog };
