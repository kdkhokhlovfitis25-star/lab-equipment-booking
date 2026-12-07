// Rendering of kit cards (US-001, FR-008).
// Cards are built with the DOM API: kit data never goes into innerHTML.
(function (LabKit) {
  "use strict";

  // Width and height attributes reserve room for the 4:3 photo before it loads;
  // CSS then stretches the photo to the card width.
  const PHOTO_SIZE = { width: 160, height: 120 };

  function statusInfo(statusId) {
    return LabKit.data.statuses.find((s) => s.id === statusId) || { id: statusId, label: statusId };
  }

  /**
   * Turns a status id into a CSS class in kebab-case, like other classes of the page.
   * @param {string} statusId for example IN_REPAIR
   * @returns {string} for example status-in-repair
   */
  function statusClass(statusId) {
    return "status-" + statusId.toLowerCase().replace(/_/g, "-");
  }

  function textElement(tag, className, text) {
    const element = document.createElement(tag);
    element.className = className;
    element.textContent = text;
    return element;
  }

  function createPhoto(kit) {
    const photo = document.createElement("img");
    photo.className = "kit-photo";
    photo.src = kit.photoUrl;
    photo.alt = "Фото: " + kit.name;
    photo.width = PHOTO_SIZE.width;
    photo.height = PHOTO_SIZE.height;
    return photo;
  }

  /**
   * Creates the card of one kit.
   * @param {object} kit catalog record
   * @param {string} categoryName category name for the card
   * @returns {HTMLElement}
   */
  function createCard(kit, categoryName) {
    const body = document.createElement("div");
    body.className = "kit-body";
    body.append(
      textElement("h3", "kit-name", kit.name),
      textElement("p", "kit-meta", categoryName),
      textElement("p", "kit-meta", "Інв. № " + kit.inventoryNumber),
      textElement("span", "status " + statusClass(kit.status), statusInfo(kit.status).label)
    );

    const card = document.createElement("article");
    card.className = "kit-card";
    card.append(createPhoto(kit), body);
    return card;
  }

  /**
   * Replaces the content of the list with cards of the given kits.
   * @param {HTMLElement} container list element
   * @param {Array<object>} kits kits to show
   * @param {Object<string, string>} categoryNames category id to name
   */
  function renderKits(container, kits, categoryNames) {
    const items = kits.map((kit) => {
      const li = document.createElement("li");
      li.append(createCard(kit, categoryNames[kit.categoryId] || ""));
      return li;
    });
    container.replaceChildren(...items);
  }

  LabKit.catalog = LabKit.catalog || {};
  LabKit.catalog.statusClass = statusClass;
  LabKit.catalog.createCard = createCard;
  LabKit.catalog.renderKits = renderKits;
})(window.LabKit = window.LabKit || {});
