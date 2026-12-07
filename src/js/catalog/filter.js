// Search and filtering of catalog kits (US-001, FR-009).
(function (LabKit) {
  "use strict";

  // Criterion value that turns a filter off. Empty values from the page mean the same.
  const ALL = "all";

  // Typographic apostrophes and similar characters that users type instead of '.
  const APOSTROPHES = /[’ʼ`´]/g;

  /**
   * Prepares text for comparison: unifies apostrophes, collapses spaces,
   * trims and converts to lower case.
   * @param {*} value text to normalize; null and undefined give ""
   * @returns {string}
   */
  function normalizeText(value) {
    return String(value == null ? "" : value)
      .replace(APOSTROPHES, "'")
      .replace(/\s+/g, " ")
      .trim()
      .toLowerCase();
  }

  // Each matcher checks one criterion; an empty criterion matches every kit.
  function matchesQuery(kit, criteria) {
    return criteria.query === "" || normalizeText(kit.name).includes(criteria.query);
  }

  function matchesCategory(kit, criteria) {
    return criteria.category === ALL || kit.categoryId === criteria.category;
  }

  function matchesStatus(kit, criteria) {
    return criteria.status === ALL || kit.status === criteria.status;
  }

  // A new filter is a new matcher in this list: filterKits itself does not change.
  const MATCHERS = [matchesQuery, matchesCategory, matchesStatus];

  /**
   * Brings criteria to one form: normalized query, ALL instead of empty values.
   * @param {{query?: string, category?: string, status?: string}} criteria
   * @returns {{query: string, category: string, status: string}}
   */
  function prepareCriteria(criteria) {
    return {
      query: normalizeText(criteria.query),
      category: criteria.category || ALL,
      status: criteria.status || ALL,
    };
  }

  /**
   * Returns kits that match all criteria.
   * @param {Array<object>} kits catalog records
   * @param {{query?: string, category?: string, status?: string}} [criteria]
   *   query searches in the kit name; "all" or an empty value disables a filter;
   *   missing or null criteria disable all filters
   * @returns {Array<object>}
   * @throws {TypeError} if kits is not an array
   */
  function filterKits(kits, criteria) {
    if (!Array.isArray(kits)) {
      throw new TypeError("filterKits: kits must be an array");
    }
    const prepared = prepareCriteria(criteria || {});
    return kits.filter((kit) => MATCHERS.every((matches) => matches(kit, prepared)));
  }

  /**
   * Counts kits in each status.
   * @param {Array<object>} kits
   * @returns {Object<string, number>} for example {AVAILABLE: 13, BOOKED: 4}
   */
  function countByStatus(kits) {
    return kits.reduce((counts, kit) => {
      counts[kit.status] = (counts[kit.status] || 0) + 1;
      return counts;
    }, {});
  }

  LabKit.catalog = LabKit.catalog || {};
  LabKit.catalog.normalizeText = normalizeText;
  LabKit.catalog.matchesQuery = matchesQuery;
  LabKit.catalog.matchesCategory = matchesCategory;
  LabKit.catalog.matchesStatus = matchesStatus;
  LabKit.catalog.filterKits = filterKits;
  LabKit.catalog.countByStatus = countByStatus;
})(window.LabKit = window.LabKit || {});
