// Integration tests: the catalog page with all its scripts in jsdom (US-001).
// TC-xxx in comments are test cases from docs/test_plan.docx.
const fs = require("fs");
const path = require("path");
const { SRC, loadCatalog } = require("../helpers/load-catalog");

const byId = (id) => document.getElementById(id);

function openCatalogPage() {
  const html = fs.readFileSync(path.join(SRC, "catalog.html"), "utf-8");
  // Scripts inserted through innerHTML do not run, so they are loaded below.
  document.body.innerHTML = html.slice(html.indexOf("<body>") + "<body>".length, html.indexOf("</body>"));
  loadCatalog("js/data/kits.js", "js/catalog/filter.js", "js/catalog/render.js", "js/catalog/app.js");
  document.dispatchEvent(new Event("DOMContentLoaded"));
}

function setFilters(query, categoryIndex, statusIndex) {
  byId("query").value = query;
  byId("category").selectedIndex = categoryIndex;
  byId("status").selectedIndex = statusIndex;
  byId("query").dispatchEvent(new Event("input", { bubbles: true }));
}

const cardNames = () => [...document.querySelectorAll("#kit-list .kit-name")].map((h) => h.textContent);

// The state right after opening is saved before beforeEach changes the filters:
// otherwise a missing first render would go unnoticed (found by mutation testing).
let opened;
beforeAll(() => {
  openCatalogPage();
  opened = { count: byId("result-count").textContent, cards: cardNames().length };
});
beforeEach(() => setFilters("", 0, 0));

describe("catalog page", () => {
  test("should_show_24_of_24_kits_when_page_opens", () => {
    expect(opened).toEqual({ count: "Знайдено комплектів: 24 з 24", cards: 24 });
  });

  test("should_show_category_name_on_card_when_page_opens", () => {
    expect(document.querySelector("#kit-list .kit-meta").textContent).toBe("Налагоджувальні плати");
  });

  test("should_label_filter_options_with_names_when_page_opens", () => {
    expect([byId("category").options[1].text, byId("status").options[1].text]).toEqual(["Налагоджувальні плати", "Вільний"]);
  });

  test("should_show_summary_by_status_when_page_opens", () => {
    expect(byId("summary").textContent).toBe("Вільні: 13 · Заброньовані: 4 · Видані: 4 · У ремонті: 3");
  });

  test("should_offer_6_categories_and_4_statuses_when_page_opens", () => {
    expect([byId("category").options.length, byId("status").options.length]).toEqual([7, 5]);
  });

  test("should_show_4_cards_when_user_searches_STM32_in_boards", () => {
    // TC-001 through the page. Act
    setFilters("STM32", 1, 0);

    // Assert
    expect(cardNames()).toEqual(["STM32 Nucleo-F401RE", "STM32 Nucleo-F446RE", "STM32F4 Discovery", "STM32 Nucleo-L476RG"]);
  });

  test("should_show_empty_state_when_nothing_matches", () => {
    // TC-012. Act
    setFilters("лазер", 0, 0);

    // Assert
    expect([byId("empty-state").hidden, byId("result-count").textContent]).toEqual([false, "Знайдено комплектів: 0 з 24"]);
  });

  test("should_show_all_kits_when_reset_button_is_clicked", () => {
    // TC-013. Arrange
    setFilters("лазер", 0, 0);

    // Act
    byId("reset").click();

    // Assert
    expect([cardNames().length, byId("empty-state").hidden]).toEqual([24, true]);
  });

  test("should_move_focus_to_search_field_when_reset_button_is_clicked", () => {
    // Arrange
    setFilters("лазер", 0, 0);

    // Act
    byId("reset").click();

    // Assert
    expect(document.activeElement).toBe(byId("query"));
  });

  test("should_not_reload_page_when_search_form_is_submitted", () => {
    // Arrange
    const submit = new Event("submit", { cancelable: true });

    // Act
    byId("filters").dispatchEvent(submit);

    // Assert
    expect(submit.defaultPrevented).toBe(true);
  });
});
