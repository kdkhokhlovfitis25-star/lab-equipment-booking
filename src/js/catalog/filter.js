// Search and filtering of catalog kits (US-001, FR-009).
(function (LabKit) {
  "use strict";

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

  /**
   * Returns kits that match all criteria.
   * @param {Array<object>} kits catalog records
   * @param {{query?: string, category?: string, status?: string}} [criteria]
   *   query searches in the kit name; "all" or an empty value disables a filter
   * @returns {Array<object>}
   */
  function filterKits(kits, criteria = {}) {
    const query = normalizeText(criteria.query);
    const category = criteria.category || "all";
    const status = criteria.status || "all";

    return kits.filter((kit) =>
      (query === "" || normalizeText(kit.name).includes(query)) &&
      (category === "all" || kit.categoryId === category) &&
      (status === "all" || kit.status === status));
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
  LabKit.catalog.filterKits = filterKits;
  LabKit.catalog.countByStatus = countByStatus;
})(window.LabKit = window.LabKit || {});
