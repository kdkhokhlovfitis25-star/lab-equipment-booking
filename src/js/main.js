// Planned modules of the first version (epics from the vision document).
const modules = [
  { code: "Е1", name: "Каталог обладнання", desc: "Картки комплектів зі статусом доступності, пошук і фільтри" },
  { code: "Е2", name: "Бронювання", desc: "Вибір дати й часу з перевіркою конфліктів" },
  { code: "Е3", name: "Видача та повернення", desc: "Сканування QR-коду й перевірка комплектності" },
  { code: "Е4", name: "Сповіщення", desc: "Підтвердження бронювань і нагадування про повернення" },
  { code: "Е5", name: "Облікові записи й ролі", desc: "Студент, викладач, лаборант, адміністратор" },
];

function renderModules(list, container) {
  const items = list.map((m) => {
    const li = document.createElement("li");

    const code = document.createElement("span");
    code.className = "code";
    code.textContent = m.code;

    const name = document.createElement("span");
    name.className = "name";
    name.textContent = m.name;

    const desc = document.createElement("span");
    desc.className = "desc";
    desc.textContent = m.desc;

    li.append(code, name, desc);
    return li;
  });
  container.replaceChildren(...items);
}

document.addEventListener("DOMContentLoaded", () => {
  renderModules(modules, document.getElementById("modules"));
  document.getElementById("year").textContent = new Date().getFullYear();
});
