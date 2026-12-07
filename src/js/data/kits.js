// Demo catalog data for US-001.
// Until the server API exists (GET /api/kits), the catalog page reads these records.
// Field names follow the class diagram: EquipmentKit, Category, KitStatus.
(function (LabKit) {
  "use strict";

  const categories = [
    { id: "boards", name: "Налагоджувальні плати" },
    { id: "scopes", name: "Осцилографи" },
    { id: "meters", name: "Мультиметри" },
    { id: "power", name: "Джерела живлення" },
    { id: "solder", name: "Паяльні станції" },
    { id: "kits", name: "Набори для макетування" },
  ];

  // Order defines the order of options in the status filter.
  const statuses = [
    { id: "AVAILABLE", label: "Вільний", summary: "Вільні" },
    { id: "BOOKED", label: "Заброньований", summary: "Заброньовані" },
    { id: "ISSUED", label: "Виданий", summary: "Видані" },
    { id: "IN_REPAIR", label: "У ремонті", summary: "У ремонті" },
  ];

  const photoByCategory = {
    boards: "img/kits/board.svg",
    scopes: "img/kits/scope.svg",
    meters: "img/kits/meter.svg",
    power: "img/kits/power.svg",
    solder: "img/kits/solder.svg",
    kits: "img/kits/kit.svg",
  };

  const rows = [
    ["LK-0001", "STM32 Nucleo-F401RE", "boards", "AVAILABLE"],
    ["LK-0002", "STM32 Nucleo-F446RE", "boards", "BOOKED"],
    ["LK-0003", "STM32F4 Discovery", "boards", "AVAILABLE"],
    ["LK-0004", "Arduino Uno R4 Minima", "boards", "ISSUED"],
    ["LK-0005", "Arduino Mega 2560", "boards", "AVAILABLE"],
    ["LK-0006", "ESP32-DevKitC", "boards", "IN_REPAIR"],
    ["LK-0007", "Raspberry Pi 5 (4 ГБ)", "boards", "BOOKED"],
    ["LK-0008", "Rigol DS1054Z", "scopes", "AVAILABLE"],
    ["LK-0009", "Rigol DHO804", "scopes", "ISSUED"],
    ["LK-0010", "Siglent SDS1104X-E", "scopes", "AVAILABLE"],
    ["LK-0011", "Owon HDS272S, портативний", "scopes", "IN_REPAIR"],
    ["LK-0012", "UNI-T UT61E+", "meters", "AVAILABLE"],
    ["LK-0013", "Fluke 115", "meters", "BOOKED"],
    ["LK-0014", "Mastech MS8268", "meters", "AVAILABLE"],
    ["LK-0015", "UNI-T UT33D+", "meters", "ISSUED"],
    ["LK-0016", "Korad KA3005D", "power", "AVAILABLE"],
    ["LK-0017", "Rigol DP832", "power", "BOOKED"],
    ["LK-0018", "Owon SPE3103", "power", "AVAILABLE"],
    ["LK-0019", "Hakko FX-888D", "solder", "AVAILABLE"],
    ["LK-0020", "Yihua 8786D з термофеном", "solder", "IN_REPAIR"],
    ["LK-0021", "Набір датчиків Arduino, 37 модулів", "kits", "AVAILABLE"],
    ["LK-0022", "Набір датчиків освітлення та вологості", "kits", "ISSUED"],
    ["LK-0023", "Макетна плата й з’єднувальні проводи", "kits", "AVAILABLE"],
    ["LK-0024", "STM32 Nucleo-L476RG", "boards", "AVAILABLE"],
  ];

  const kits = rows.map(([inventoryNumber, name, categoryId, status], index) => ({
    id: index + 1,
    inventoryNumber,
    name,
    categoryId,
    status,
    photoUrl: photoByCategory[categoryId],
  }));

  LabKit.data = { categories, statuses, kits };
})(window.LabKit = window.LabKit || {});
