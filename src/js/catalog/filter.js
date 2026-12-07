// Search and filtering of catalog kits (US-001, FR-009).
(function (LabKit) {
  "use strict";

  // Filter kits by name, category and status
  function filterKits(kits, criteria) {
    return kits.filter(function (kit) {
      const byName = kit.name.toLowerCase().includes(criteria.query.toLowerCase());
      const byCategory = criteria.category === "all" || kit.categoryId === criteria.category;
      const byStatus = criteria.status === "all" || kit.status === criteria.status;
      return byName && byCategory && byStatus;
    });
  }

  // Count kits in each status
  function countByStatus(kits) {
    const counts = {};
    kits.forEach(function (kit) {
      counts[kit.status] = (counts[kit.status] || 0) + 1;
    });
    return counts;
  }

  LabKit.catalog = LabKit.catalog || {};
  LabKit.catalog.filterKits = filterKits;
  LabKit.catalog.countByStatus = countByStatus;
})(window.LabKit = window.LabKit || {});
