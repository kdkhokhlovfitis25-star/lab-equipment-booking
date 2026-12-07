// Browser tests for catalog filtering. Open tests/catalog.test.html to run them.
(function (LabKit) {
  "use strict";

  const { kits } = LabKit.data;
  const { normalizeText, filterKits, countByStatus } = LabKit.catalog;
  const results = [];

  function test(name, fn) {
    try {
      fn();
      results.push({ name, ok: true });
    } catch (error) {
      results.push({ name, ok: false, message: error.message });
    }
  }

  function assertEqual(actual, expected) {
    const a = JSON.stringify(actual);
    const e = JSON.stringify(expected);
    if (a !== e) {
      throw new Error("очікувалось " + e + ", отримано " + a);
    }
  }

  const ids = (list) => list.map((kit) => kit.inventoryNumber);

  test("normalizeText прибирає зайві пропуски й змінює регістр", () => {
    assertEqual(normalizeText("  STM32   Nucleo "), "stm32 nucleo");
  });

  test("normalizeText уніфікує апострофи", () => {
    assertEqual(normalizeText("з’єднувальні"), normalizeText("з'єднувальні"));
  });

  test("normalizeText повертає порожній рядок для undefined", () => {
    assertEqual(normalizeText(undefined), "");
  });

  test("пошук «STM32» у категорії «Налагоджувальні плати» (критерій прийняття US-001)", () => {
    const found = filterKits(kits, { query: "STM32", category: "boards", status: "all" });
    assertEqual(ids(found), ["LK-0001", "LK-0002", "LK-0003", "LK-0024"]);
  });

  test("пошук не залежить від пропусків навколо запиту", () => {
    const found = filterKits(kits, { query: "  stm32 ", category: "boards", status: "all" });
    assertEqual(found.length, 4);
  });

  test("пошук із прямим апострофом знаходить назву з типографським", () => {
    const found = filterKits(kits, { query: "з'єднувальні", category: "all", status: "all" });
    assertEqual(ids(found), ["LK-0023"]);
  });

  test("фільтр за статусом «У ремонті»", () => {
    const found = filterKits(kits, { query: "", category: "all", status: "IN_REPAIR" });
    assertEqual(ids(found), ["LK-0006", "LK-0011", "LK-0020"]);
  });

  test("порожній результат, якщо жоден комплект не підходить", () => {
    assertEqual(filterKits(kits, { query: "лазер", category: "all", status: "all" }), []);
  });

  test("без критеріїв повертаються всі комплекти", () => {
    assertEqual(filterKits(kits).length, kits.length);
  });

  test("countByStatus рахує кожен комплект рівно один раз", () => {
    const counts = countByStatus(kits);
    const total = Object.values(counts).reduce((sum, n) => sum + n, 0);
    assertEqual(total, kits.length);
    assertEqual(counts.AVAILABLE, 13);
  });

  const list = document.getElementById("tests");
  results.forEach((r) => {
    const li = document.createElement("li");
    li.className = r.ok ? "pass" : "fail";
    li.textContent = r.ok ? r.name : r.name + ": " + r.message;
    list.append(li);
  });
  const passed = results.filter((r) => r.ok).length;
  document.getElementById("tests-summary").textContent =
    "Пройдено тестів: " + passed + " з " + results.length;
  console.log("[catalog tests] passed " + passed + "/" + results.length);
})(window.LabKit = window.LabKit || {});
