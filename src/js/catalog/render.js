// Rendering of kit cards (US-001, FR-008).
(function (LabKit) {
  "use strict";

  const STATUS_LABELS = {
    AVAILABLE: "Вільний",
    BOOKED: "Заброньований",
    ISSUED: "Виданий",
    IN_REPAIR: "У ремонті",
  };

  // Build HTML of one kit card
  function createCardHtml(kit, categoryName) {
    return `
      <li>
        <article class="kit-card">
          <img class="kit-photo" src="${kit.photoUrl}" alt="Фото: ${kit.name}" width="160" height="120">
          <div class="kit-body">
            <h3 class="kit-name">${kit.name}</h3>
            <p class="kit-meta">${categoryName}</p>
            <p class="kit-meta">Інв. № ${kit.inventoryNumber}</p>
            <span class="status status-${kit.status.toLowerCase()}">${STATUS_LABELS[kit.status]}</span>
          </div>
        </article>
      </li>`;
  }

  // Render all cards into the list
  function renderKits(container, kits, categoryNames) {
    container.innerHTML = kits
      .map((kit) => createCardHtml(kit, categoryNames[kit.categoryId]))
      .join("");
  }

  LabKit.catalog = LabKit.catalog || {};
  LabKit.catalog.renderKits = renderKits;
})(window.LabKit = window.LabKit || {});
