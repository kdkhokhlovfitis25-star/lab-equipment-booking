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

  /**
   * Finds the page elements the catalog works with.
   * @returns {Object<string, HTMLElement>} view: form, fields, list and messages
   */
  function queryElements() {
    const byId = (id) => document.getElementById(id);
    return {
      form: byId("filters"),
      query: byId("query"),
      category: byId("category"),
      status: byId("status"),
      summary: byId("summary"),
      list: byId("kit-list"),
      count: byId("result-count"),
      empty: byId("empty-state"),
      reset: byId("reset"),
    };
  }

  function readCriteria(view) {
    return { query: view.query.value, category: view.category.value, status: view.status.value };
  }

  /**
   * Shows the found kits, the counter and, if nothing is found, the empty state.
   * @param {Object<string, HTMLElement>} view
   * @param {Array<object>} visible kits after filtering
   * @param {Object<string, string>} categoryNames category id to name
   */
  function showResult(view, visible, categoryNames) {
    catalog.renderKits(view.list, visible, categoryNames);
    view.count.textContent = "Знайдено комплектів: " + visible.length + " з " + data.kits.length;
    view.empty.hidden = visible.length > 0;
  }

  function bindEvents(view, apply) {
    view.form.addEventListener("input", apply);
    view.form.addEventListener("submit", (event) => event.preventDefault());
    view.reset.addEventListener("click", () => {
      view.form.reset();
      apply();
      view.query.focus();
    });
  }

  function init() {
    const view = queryElements();
    const categoryNames = Object.fromEntries(data.categories.map((c) => [c.id, c.name]));

    fillSelect(view.category, data.categories, (c) => c.name);
    fillSelect(view.status, data.statuses, (s) => s.label);
    view.summary.textContent = summaryText(data.kits);

    const apply = () => {
      const visible = catalog.filterKits(data.kits, readCriteria(view));
      showResult(view, visible, categoryNames);
    };
    bindEvents(view, apply);
    apply();
  }

  document.addEventListener("DOMContentLoaded", init);
})(window.LabKit = window.LabKit || {});
