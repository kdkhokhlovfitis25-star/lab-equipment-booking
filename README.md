# LabKit

LabKit – вебзастосунок для обліку та бронювання лабораторного обладнання кафедри. Студенти бачать, які комплекти вільні, і бронюють їх на потрібний час, а лаборант видає й приймає обладнання за QR-кодом. Проєкт розробляється як наскрізний навчальний.

## Структура репозиторію

- `docs/` – проєктна документація: бриф, проєктне бачення, специфікація v0.1, склад команди, специфікація вимог `SRS.docx` (v1.1), план проєкту `project_plan.docx`;
- `docs/diagrams/` – модель процесу в BPMN 2.0 (`.bpmn`) та її зображення (`.svg`, `.png`);
- `src/` – вихідний код вебзастосунку: головна сторінка, скрипти й стилі;
- `.github/ISSUE_TEMPLATE/` – шаблон Issue для User Stories;
- `.gitignore` – файли, які Git не відстежує;
- `.bpmnlintrc` – налаштування валідатора BPMN-діаграм bpmnlint.

## Планування

Робота ведеться двотижневими спринтами в GitHub Projects (дошка, таблиця й Roadmap). Спринти оформлено як Milestones `Sprint 1`–`Sprint 5`, план і ризики наведено в `docs/project_plan.docx`.

## Вимоги

User Stories ведуться в розділі Issues з мітками `user-story` і `priority: high / medium / low`. Зв’язок історій із функціональними вимогами наведено в таблиці трасованості в `docs/SRS.docx`.

## Моделі процесів

Ключовий процес системи – бронювання, видача та повернення лабораторного обладнання – описано BPMN-діаграмою.

![BPMN-діаграма процесу бронювання, видачі та повернення обладнання](docs/diagrams/booking-process.svg)

- Вихідний файл моделі: [`docs/diagrams/booking-process.bpmn`](docs/diagrams/booking-process.bpmn) (відкривається на [demo.bpmn.io](https://demo.bpmn.io) або в Camunda Desktop Modeler).
- Зображення: [SVG](docs/diagrams/booking-process.svg), [PNG](docs/diagrams/booking-process.png).
- Перевірка моделі: `npx bpmnlint docs/diagrams/booking-process.bpmn`.

## Технології

HTML, CSS і JavaScript на клієнті; Node.js 26 LTS та Express на сервері; SQLite як база даних.

## Запуск

Збирання не потрібне: відкрийте `src/index.html` у браузері.
