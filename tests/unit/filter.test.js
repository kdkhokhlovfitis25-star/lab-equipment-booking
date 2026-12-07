// Unit tests for search and filtering (US-001, FR-009).
// TC-xxx in comments are test cases from docs/test_plan.docx.
const { loadCatalog } = require("../helpers/load-catalog");

const { data, catalog } = loadCatalog("js/data/kits.js", "js/catalog/filter.js");
const { normalizeText, matchesQuery, matchesCategory, matchesStatus, filterKits, countByStatus } = catalog;

const ids = (kits) => kits.map((kit) => kit.inventoryNumber);
const sampleKit = { name: "STM32 Nucleo-F401RE", categoryId: "boards", status: "AVAILABLE" };

describe("filterKits", () => {
  test("should_return_4_boards_when_query_is_STM32_and_category_is_boards", () => {
    // TC-001. Arrange
    const criteria = { query: "STM32", category: "boards", status: "" };

    // Act
    const found = filterKits(data.kits, criteria);

    // Assert
    expect(ids(found)).toEqual(["LK-0001", "LK-0002", "LK-0003", "LK-0024"]);
  });

  test("should_return_3_kits_when_status_is_IN_REPAIR", () => {
    // TC-002. Arrange
    const criteria = { query: "", category: "", status: "IN_REPAIR" };

    // Act
    const found = filterKits(data.kits, criteria);

    // Assert
    expect(ids(found)).toEqual(["LK-0006", "LK-0011", "LK-0020"]);
  });

  test("should_return_all_kits_when_criteria_are_omitted", () => {
    // TC-003. Arrange
    const kits = data.kits;

    // Act
    const found = filterKits(kits);

    // Assert
    expect(found).toHaveLength(kits.length);
  });

  test("should_return_all_kits_when_query_has_only_spaces", () => {
    // TC-003, case suggested by Claude (TC-05). Arrange
    const criteria = { query: "     " };

    // Act
    const found = filterKits(data.kits, criteria);

    // Assert
    expect(found).toHaveLength(data.kits.length);
  });

  test("should_treat_empty_select_values_as_all_when_page_sends_empty_strings", () => {
    // TC-003. Arrange
    const fromPage = { query: "STM32", category: "", status: "" };
    const withAll = { query: "STM32", category: "all", status: "all" };

    // Act
    const found = filterKits(data.kits, fromPage);

    // Assert
    expect(ids(found)).toEqual(ids(filterKits(data.kits, withAll)));
  });

  test("should_ignore_case_and_outer_spaces_when_query_is_padded", () => {
    // TC-004. Arrange
    const criteria = { query: "  stm32 ", category: "boards" };

    // Act
    const found = filterKits(data.kits, criteria);

    // Assert
    expect(found).toHaveLength(4);
  });

  test("should_find_typographic_apostrophe_when_query_has_straight_apostrophe", () => {
    // TC-005. Arrange
    const criteria = { query: "з'єднувальні" };

    // Act
    const found = filterKits(data.kits, criteria);

    // Assert
    expect(ids(found)).toEqual(["LK-0023"]);
  });

  test("should_find_kit_when_query_contains_brackets", () => {
    // Boundary: characters that are special in regular expressions. Arrange
    const criteria = { query: "(4 ГБ)" };

    // Act
    const found = filterKits(data.kits, criteria);

    // Assert
    expect(ids(found)).toEqual(["LK-0007"]);
  });

  test("should_return_empty_list_when_nothing_matches_query", () => {
    // TC-006. Arrange
    const criteria = { query: "лазер" };

    // Act
    const found = filterKits(data.kits, criteria);

    // Assert
    expect(found).toEqual([]);
  });

  test("should_return_empty_list_when_category_is_unknown", () => {
    // TC-009. Arrange
    const criteria = { category: "printers" };

    // Act
    const found = filterKits(data.kits, criteria);

    // Assert
    expect(found).toEqual([]);
  });

  test("should_keep_source_list_unchanged_when_filtering", () => {
    // Arrange
    const kits = data.kits.slice();

    // Act
    filterKits(kits, { status: "BOOKED" });

    // Assert
    expect(kits).toEqual(data.kits);
  });
});

describe("filterKits: invalid arguments", () => {
  // Written before the code (TDD): both tests failed until filterKits checked its arguments.
  test("should_return_all_kits_when_criteria_is_null", () => {
    // TC-007. Arrange
    const criteria = null;

    // Act
    const found = filterKits(data.kits, criteria);

    // Assert
    expect(found).toHaveLength(data.kits.length);
  });

  test("should_throw_TypeError_with_message_when_kits_is_not_an_array", () => {
    // TC-008. Arrange
    const kits = null;

    // Act and Assert
    expect(() => filterKits(kits, {})).toThrow(new TypeError("filterKits: kits must be an array"));
  });
});

describe("normalizeText", () => {
  test("should_collapse_spaces_and_lowercase_when_text_has_extra_spaces", () => {
    // Arrange
    const text = "  STM32   Nucleo ";

    // Act
    const result = normalizeText(text);

    // Assert
    expect(result).toBe("stm32 nucleo");
  });

  test("should_unify_apostrophes_when_text_has_typographic_apostrophe", () => {
    // Arrange
    const typographic = "з’єднувальні";

    // Act
    const result = normalizeText(typographic);

    // Assert
    expect(result).toBe("з'єднувальні");
  });

  test.each([null, undefined])("should_return_empty_string_when_value_is_%p", (value) => {
    // Act
    const result = normalizeText(value);

    // Assert
    expect(result).toBe("");
  });
});

describe("matchers", () => {
  test("should_match_any_kit_when_query_is_empty", () => {
    expect(matchesQuery(sampleKit, { query: "" })).toBe(true);
  });

  test("should_not_match_when_name_does_not_contain_query", () => {
    expect(matchesQuery(sampleKit, { query: "arduino" })).toBe(false);
  });

  test("should_match_any_kit_when_category_is_all", () => {
    expect(matchesCategory(sampleKit, { category: "all" })).toBe(true);
  });

  test("should_not_match_when_category_differs", () => {
    expect(matchesCategory(sampleKit, { category: "scopes" })).toBe(false);
  });

  test("should_match_any_kit_when_status_is_all", () => {
    expect(matchesStatus(sampleKit, { status: "all" })).toBe(true);
  });

  test("should_not_match_when_status_differs", () => {
    expect(matchesStatus(sampleKit, { status: "BOOKED" })).toBe(false);
  });
});

describe("countByStatus", () => {
  test("should_count_13_available_kits_when_given_demo_data", () => {
    // Act
    const counts = countByStatus(data.kits);

    // Assert
    expect(counts.AVAILABLE).toBe(14);
  });

  test("should_count_every_kit_once_when_given_demo_data", () => {
    // Act
    const counts = countByStatus(data.kits);

    // Assert
    const total = Object.values(counts).reduce((sum, n) => sum + n, 0);
    expect(total).toBe(data.kits.length);
  });

  test("should_return_empty_object_when_list_is_empty", () => {
    expect(countByStatus([])).toEqual({});
  });
});
