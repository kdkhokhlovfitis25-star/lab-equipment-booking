# LabKit

LabKit – вебзастосунок для обліку та бронювання лабораторного обладнання кафедри. Студенти бачать, які комплекти вільні, і бронюють їх на потрібний час, а лаборант видає й приймає обладнання за QR-кодом. Проєкт розробляється як наскрізний навчальний.

## Структура репозиторію

- `docs/` – проєктна документація: бриф, проєктне бачення, специфікація v0.1, склад команди, специфікація вимог `SRS.docx` (v1.2), план проєкту `project_plan.docx`;
- `docs/diagrams/` – модель процесу в BPMN 2.0 (`.bpmn`), UML-діаграми в PlantUML (`.puml`) та їхні зображення (`.svg`, `.png`);
- `src/` – вихідний код вебзастосунку: головна сторінка, каталог обладнання (`catalog.html`), скрипти, стилі й браузерні тести (`tests/`);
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

## Архітектура (Architecture)

Архітектуру описано трьома UML-діаграмами в PlantUML. Код діаграм можна відкрити й змінити на [сервері PlantUML](https://www.plantuml.com/plantuml) або в будь-якому редакторі з підтримкою PlantUML.

| Діаграма | Код | Зображення |
| --- | --- | --- |
| Варіанти використання | [`use_case.puml`](docs/diagrams/use_case.puml) | [`use_case.png`](docs/diagrams/use_case.png) |
| Класи | [`class.puml`](docs/diagrams/class.puml) | [`class.png`](docs/diagrams/class.png) |
| Послідовність: бронювання комплекту | [`sequence_booking.puml`](docs/diagrams/sequence_booking.puml) | [`sequence_booking.png`](docs/diagrams/sequence_booking.png) |

![Діаграма варіантів використання](docs/diagrams/use_case.png)

![Діаграма класів](docs/diagrams/class.png)

![Діаграма послідовності бронювання комплекту](docs/diagrams/sequence_booking.png)

## Технології

HTML, CSS і JavaScript на клієнті; Node.js 26 LTS та Express на сервері; SQLite як база даних.

## Запуск

Збирання не потрібне: відкрийте файли в браузері.

- `src/index.html` – головна сторінка проєкту;
- `src/catalog.html` – каталог обладнання з пошуком за назвою та фільтрами за категорією й статусом (US-001). До появи серверної частини каталог використовує демонстраційні дані з `src/js/data/kits.js`;
- `src/tests/catalog.test.html` – браузерні тести функцій пошуку й фільтрування; після відкриття сторінка має показати «Пройдено тестів: 10 з 10».

## Правила розробки

- Робота ведеться за GitHub Flow: кожна User Story розробляється в окремій гілці від `main` і потрапляє в `main` через Pull Request після review.
- Назви гілок: `feature/us-<номер>-<коротка-назва>`, `bugfix/<опис>`, `docs/<опис>`, `refactor/<опис>`.
- Повідомлення комітів за Conventional Commits: `тип(область): короткий опис`, наприклад `feat(catalog): add search and filter functions`.
- Pull Request містить розділи «Що зроблено», «Навіщо», «Зміни», «Як перевірити», «Пов’язані Issues» і закриває Issue ключовим словом `Closes #<номер>`. Злиття – через Squash and merge.
