// Catalog page: connects filters, list and summary (US-001).
(function (LabKit) {
  "use strict";

  const { data, catalog } = LabKit;

  /**
   * Adds options to a select after its first "all" option.
   * @param {HTMLSelectElement} select
   * @param {Array<object>} items
   * @param {function(object): string} labelOf text of the option
   */
  function fillSelect(select, items, labelOf) {
    items.forEach((item) => select.add(new Option(labelOf(item), item.id)));
  }

  function summaryText(kits) {
    const counts = catalog.countByStatus(kits);
    return data.statuses.map((s) => s.summary + ": " + (counts[s.id] || 0)).join(" · ");
  }

  function init() {
    const form = document.getElementById("filters");
    const query = document.getElementById("query");
    const category = document.getElementById("category");
    const status = document.getElementById("status");
    const list = document.getElementById("kit-list");
    const count = document.getElementById("result-count");
    const empty = document.getElementById("empty-state");

    const categoryNames = Object.fromEntries(data.categories.map((c) => [c.id, c.name]));

    fillSelect(category, data.categories, (c) => c.name);
    fillSelect(status, data.statuses, (s) => s.label);
    document.getElementById("summary").textContent = summaryText(data.kits);

    function apply() {
      const visible = catalog.filterKits(data.kits, {
        query: query.value,
        category: category.value,
        status: status.value,
      });
      catalog.renderKits(list, visible, categoryNames);
      count.textContent = "Знайдено комплектів: " + visible.length + " з " + data.kits.length;
      empty.hidden = visible.length > 0;
    }

    form.addEventListener("input", apply);
    form.addEventListener("submit", (event) => event.preventDefault());
    document.getElementById("reset").addEventListener("click", () => {
      form.reset();
      apply();
      query.focus();
    });

    apply();
  }

  document.addEventListener("DOMContentLoaded", init);
})(window.LabKit = window.LabKit || {});
