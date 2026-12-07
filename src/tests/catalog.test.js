// Browser tests for catalog filtering. Open tests/catalog.test.html to run them.
(function (LabKit) {
  "use strict";

  const { kits } = LabKit.data;
  const { normalizeText, filterKits, countByStatus } = LabKit.catalog;
  const { matchesQuery, matchesCategory, matchesStatus, statusClass, createCard } = LabKit.catalog;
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

  // Tests added during refactoring (LR 7): each extracted function is checked on its own.
  const sampleKit = { name: "STM32 Nucleo-F401RE", categoryId: "boards", status: "AVAILABLE" };

  test("matchesQuery: порожній запит підходить будь-якому комплекту, інакше шукає в назві", () => {
    const results = ["", "nucleo", "arduino"].map((query) => matchesQuery(sampleKit, { query }));
    assertEqual(results, [true, true, false]);
  });

  test("matchesCategory: «all» підходить будь-якій категорії, інакше потрібен збіг", () => {
    const results = ["all", "boards", "scopes"].map((category) => matchesCategory(sampleKit, { category }));
    assertEqual(results, [true, true, false]);
  });

  test("matchesStatus: «all» підходить будь-якому статусу, інакше потрібен збіг", () => {
    const results = ["all", "AVAILABLE", "BOOKED"].map((status) => matchesStatus(sampleKit, { status }));
    assertEqual(results, [true, true, false]);
  });

  test("порожні значення списків на сторінці діють як «усі»", () => {
    const fromPage = filterKits(kits, { query: "STM32", category: "", status: "" });
    const withAll = filterKits(kits, { query: "STM32", category: "all", status: "all" });
    assertEqual(ids(fromPage), ids(withAll));
    assertEqual(filterKits(kits, { query: "", category: "", status: "" }).length, kits.length);
  });

  test("statusClass перетворює ідентифікатор статусу на клас у kebab-case", () => {
    assertEqual(["AVAILABLE", "IN_REPAIR"].map(statusClass), ["status-available", "status-in-repair"]);
  });

  test("createCard будує картку з фото 160 × 120 і бейджем статусу", () => {
    const kit = kits.find((k) => k.inventoryNumber === "LK-0006");
    const card = createCard(kit, "Налагоджувальні плати");
    const photo = card.querySelector("img");
    const badge = card.querySelector(".status");
    assertEqual([photo.width, photo.height, photo.alt], [160, 120, "Фото: " + kit.name]);
    assertEqual([badge.className, badge.textContent], ["status status-in-repair", "У ремонті"]);
  });

  test("renderKits замінює вміст списку картками знайдених комплектів", () => {
    const listElement = document.createElement("ul");
    listElement.append(document.createElement("li"));
    LabKit.catalog.renderKits(listElement, kits.slice(0, 3), { boards: "Налагоджувальні плати" });
    assertEqual(listElement.children.length, 3);
    assertEqual(listElement.querySelectorAll("li > .kit-card").length, 3);
  });

  test("кожен статус має в catalog.css власний колір бейджа", () => {
    const box = document.createElement("div");
    box.className = "offscreen";
    document.body.append(box);
    const colors = LabKit.data.statuses.map((s) => {
      const card = createCard({ ...kits[0], status: s.id }, "");
      box.append(card);
      return getComputedStyle(card.querySelector(".status")).backgroundColor;
    });
    box.remove();
    assertEqual(new Set(colors).size, LabKit.data.statuses.length);
    assertEqual(colors.includes("rgba(0, 0, 0, 0)"), false);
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
