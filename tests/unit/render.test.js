// Unit tests for kit cards (US-001, FR-008).
// TC-xxx in comments are test cases from docs/test_plan.docx.
const fs = require("fs");
const path = require("path");
const { SRC, loadCatalog } = require("../helpers/load-catalog");

const { data, catalog } = loadCatalog("js/data/kits.js", "js/catalog/render.js");
const { statusClass, createCard, renderKits } = catalog;

const repairKit = data.kits.find((kit) => kit.inventoryNumber === "LK-0006");

describe("statusClass", () => {
  test("should_return_kebab_case_class_when_status_has_underscore", () => {
    expect(statusClass("IN_REPAIR")).toBe("status-in-repair");
  });

  test("should_return_lowercase_class_when_status_is_one_word", () => {
    expect(statusClass("AVAILABLE")).toBe("status-available");
  });
});

describe("createCard", () => {
  test("should_show_kit_name_in_heading_when_card_is_created", () => {
    // TC-010. Act
    const card = createCard(repairKit, "Налагоджувальні плати");

    // Assert
    expect(card.querySelector("h3.kit-name").textContent).toBe("ESP32-DevKitC");
  });

  test("should_show_category_and_inventory_number_when_card_is_created", () => {
    // TC-010. Act
    const card = createCard(repairKit, "Налагоджувальні плати");

    // Assert
    const meta = [...card.querySelectorAll(".kit-meta")].map((p) => p.textContent);
    expect(meta).toEqual(["Налагоджувальні плати", "Інв. № LK-0006"]);
  });

  test("should_show_status_badge_when_card_is_created", () => {
    // TC-010. Act
    const badge = createCard(repairKit, "").querySelector(".status");

    // Assert
    expect([badge.className, badge.textContent]).toEqual(["status status-in-repair", "У ремонті"]);
  });

  test("should_add_photo_160x120_with_alt_text_when_card_is_created", () => {
    // TC-010. Act
    const photo = createCard(repairKit, "").querySelector("img");

    // Assert
    expect([photo.width, photo.height, photo.alt]).toEqual([160, 120, "Фото: ESP32-DevKitC"]);
  });

  test("should_use_layout_classes_from_catalog_css_when_card_is_created", () => {
    // Act
    const card = createCard(repairKit, "");

    // Assert
    expect([card.className, card.querySelector("img").className, card.lastChild.className]).toEqual(["kit-card", "kit-photo", "kit-body"]);
  });

  test("should_show_status_id_when_status_is_unknown", () => {
    // Arrange
    const kit = { ...repairKit, status: "LOST" };

    // Act
    const badge = createCard(kit, "").querySelector(".status");

    // Assert
    expect(badge.textContent).toBe("LOST");
  });

  test("should_show_name_as_text_when_name_contains_html", () => {
    // Regression test for the XSS fixed in LR 6. Arrange
    const kit = { ...repairKit, name: "<img src=x onerror=alert(1)>" };

    // Act
    const card = createCard(kit, "");

    // Assert
    expect(card.querySelectorAll("img")).toHaveLength(1);
  });
});

describe("renderKits", () => {
  test("should_replace_old_items_when_list_is_rendered", () => {
    // Arrange
    const list = document.createElement("ul");
    list.append(document.createElement("li"));

    // Act
    renderKits(list, data.kits.slice(0, 3), { boards: "Налагоджувальні плати" });

    // Assert
    expect(list.querySelectorAll("li > .kit-card")).toHaveLength(3);
  });

  test("should_show_category_name_when_category_is_known", () => {
    // Arrange
    const list = document.createElement("ul");

    // Act
    renderKits(list, [repairKit], { boards: "Налагоджувальні плати" });

    // Assert
    expect(list.querySelector(".kit-meta").textContent).toBe("Налагоджувальні плати");
  });

  test("should_leave_category_empty_when_category_name_is_missing", () => {
    // Arrange
    const list = document.createElement("ul");

    // Act
    renderKits(list, [repairKit], {});

    // Assert
    expect(list.querySelector(".kit-meta").textContent).toBe("");
  });
});

describe("catalog.css", () => {
  const css = fs.readFileSync(path.join(SRC, "css", "catalog.css"), "utf-8");

  // TC-011: a status without its CSS rule would show a badge without colour.
  test.each(data.statuses.map((s) => s.id))("should_have_badge_style_when_status_is_%s", (statusId) => {
    expect(css).toContain("." + statusClass(statusId) + " {");
  });
});
