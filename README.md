# LabKit

[![CI](https://github.com/kdkhokhlovfitis25-star/lab-equipment-booking/actions/workflows/ci.yml/badge.svg)](https://github.com/kdkhokhlovfitis25-star/lab-equipment-booking/actions/workflows/ci.yml)

LabKit – вебзастосунок для обліку та бронювання лабораторного обладнання кафедри. Студенти бачать, які комплекти вільні, і бронюють їх на потрібний час, а лаборант видає й приймає обладнання за QR-кодом. Проєкт розробляється як наскрізний навчальний.

## Структура репозиторію

- `docs/` – проєктна документація: бриф, проєктне бачення, специфікація v0.1, склад команди, специфікація вимог `SRS.docx` (v1.2), план проєкту `project_plan.docx`, тест-план `test_plan.docx`, зведений навігатор по артефактах проєкту `PROJECT_PORTFOLIO.md`;
- `docs/diagrams/` – модель процесу в BPMN 2.0 (`.bpmn`), UML-діаграми в PlantUML (`.puml`) та їхні зображення (`.svg`, `.png`);
- `src/` – вихідний код вебзастосунку: головна сторінка, каталог обладнання (`catalog.html`), скрипти й стилі;
- `tests/` – автоматичні тести Jest: `unit/` – модульні, `integration/` – сторінка каталогу разом з усіма скриптами, `helpers/` – завантаження скриптів у тести;
- `.github/ISSUE_TEMPLATE/` – шаблон Issue для User Stories;
- `.github/workflows/ci.yml` – конвеєр безперервної інтеграції GitHub Actions;
- `.gitignore` – файли, які Git не відстежує;
- `.bpmnlintrc` – налаштування валідатора BPMN-діаграм bpmnlint;
- `eslint.config.js`, `jest.config.js`, `package.json` – налаштування перевірок якості коду (ESLint, jscpd) і тестів (Jest).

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
- `src/catalog.html` – каталог обладнання з пошуком за назвою та фільтрами за категорією й статусом (US-001). До появи серверної частини каталог використовує демонстраційні дані з `src/js/data/kits.js`.

## Тестування

Стратегію, тест-кейси та критерії успіху описано в тест-плані `docs/test_plan.docx`. Автоматичні тести написано на Jest за патерном AAA (Arrange – Act – Assert); скрипти сторінки виконуються в jsdom, тому браузер для тестів не потрібен.

```bash
npm install            # один раз: встановлює Jest, ESLint і jscpd
npm test               # усі тести
npm run test:coverage  # тести й покриття коду (поріг 60 %)
```

## Якість коду

Код перевіряють ESLint і детектор дублювання jscpd. Пороги відповідають нормам метрик якості:

| Метрика | Поріг | Правило |
| --- | --- | --- |
| Цикломатична складність функції | ≤ 10 | `complexity` |
| Довжина функції | ≤ 20 рядків | `max-lines-per-function` |
| Глибина вкладеності | ≤ 3 | `max-depth` |
| Кількість параметрів | ≤ 3 | `max-params` |
| Дублювання коду | < 5 % | `jscpd --threshold 5` |

Для перевірки потрібен Node.js:

```bash
npm install          # один раз, якщо ще не виконано
npm run lint         # метрики й стиль, ESLint
npm run duplication  # дублювання коду, jscpd
npm run quality      # обидві перевірки
```

## Безперервна інтеграція

GitHub Actions запускає `.github/workflows/ci.yml` після кожного push у `main` або `develop` і для кожного Pull Request до `main`; запустити вручну можна на вкладці Actions. Workflow має два завдання:

- `Quality checks` – `npm run quality` (ESLint і jscpd) на Node.js 26;
- `Tests` – `npm run test:coverage` на Node.js 24 і 26; звіт про покриття зберігається як артефакт `coverage-node-<версія>` на 7 днів.

Значок на початку README показує результат останнього запуску в гілці `main`.

## Правила розробки

- Робота ведеться за GitHub Flow: кожна User Story розробляється в окремій гілці від `main` і потрапляє в `main` через Pull Request після review.
- Назви гілок: `feature/us-<номер>-<коротка-назва>`, `bugfix/<опис>`, `docs/<опис>`, `refactor/<опис>`.
- Повідомлення комітів за Conventional Commits: `тип(область): короткий опис`, наприклад `feat(catalog): add search and filter functions`.
- Перед створенням Pull Request запускаються `npm run quality` і `npm test`: перевірки й тести мають пройти без помилок. Pull Request зливається лише після успішного CI.
- Pull Request містить розділи «Що зроблено», «Навіщо», «Зміни», «Як перевірити», «Пов’язані Issues» і закриває Issue ключовим словом `Closes #<номер>`. Злиття – через Squash and merge.

CI перевіряє кожен Pull Request до main.
