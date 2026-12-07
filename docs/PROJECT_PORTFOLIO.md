# Project Portfolio: LabKit

LabKit – вебзастосунок для обліку та бронювання лабораторного обладнання кафедри. Студенти бачать, які комплекти вільні, і бронюють їх, а лаборант видає й приймає обладнання за QR-кодом. Проєкт виконано як наскрізний у курсі «Інженерія програмного забезпечення» (ЛР № 1–9).

## Команда

| Учасник | Роль |
|---------|------|
| Хохлов Костянтин | Project Lead, Analyst, Developer |

## Репозиторій

- GitHub: https://github.com/kdkhokhlovfitis25-star/lab-equipment-booking
- CI Status: [![CI](https://github.com/kdkhokhlovfitis25-star/lab-equipment-booking/actions/workflows/ci.yml/badge.svg)](https://github.com/kdkhokhlovfitis25-star/lab-equipment-booking/actions/workflows/ci.yml)
- Issues (User Stories): https://github.com/kdkhokhlovfitis25-star/lab-equipment-booking/issues?q=is%3Aissue
- Pull Requests: https://github.com/kdkhokhlovfitis25-star/lab-equipment-booking/pulls?q=is%3Apr+is%3Amerged
- GitHub Project (Kanban, Roadmap): [посилання на проєкт LabKit]

## Артефакти за лабораторними роботами

| ЛР | Тема | Документи / артефакти | Посилання |
|----|------|-----------------------|-----------|
| ЛР1 | Ідея та середовище | Бриф, проєктне бачення, специфікація v0.1, склад команди | [01-project-brief.docx](01-project-brief.docx), [02-vision-document.docx](02-vision-document.docx), [03-specification-v0.1.docx](03-specification-v0.1.docx), [04-team.docx](04-team.docx) |
| ЛР2 | Вимоги (SRS) | SRS (32 FR, 13 NFR), 13 User Stories у GitHub Issues, шаблон Issue | [SRS.docx](SRS.docx), [Issues](https://github.com/kdkhokhlovfitis25-star/lab-equipment-booking/issues?q=is%3Aissue), [user-story.md](../.github/ISSUE_TEMPLATE/user-story.md) |
| ЛР3 | Планування (Agile) | Product Backlog за MoSCoW, 5 спринтів, Kanban-дошка, Roadmap, діаграма Ганта, ризики | [project_plan.docx](project_plan.docx), [Milestones](https://github.com/kdkhokhlovfitis25-star/lab-equipment-booking/milestones), GitHub Project |
| ЛР4 | BPMN | Процес бронювання, видачі та повернення обладнання (BPMN 2.0, 3 доріжки) | [booking-process.bpmn](diagrams/booking-process.bpmn), [booking-process.svg](diagrams/booking-process.svg) |
| ЛР5 | Архітектура (UML) | Діаграми варіантів використання, класів і послідовності (PlantUML) | [use_case.puml](diagrams/use_case.puml), [class.puml](diagrams/class.puml), [sequence_booking.puml](diagrams/sequence_booking.puml) |
| ЛР6 | Розробка (Git) | Каталог обладнання (US-001), GitHub Flow, Pull Request, code review | [src/](../src/), [Pull Requests](https://github.com/kdkhokhlovfitis25-star/lab-equipment-booking/pulls?q=is%3Apr+is%3Amerged) |
| ЛР7 | Метрики та рефакторинг | Метрики до і після в описі Pull Request, налаштування ESLint і jscpd | [eslint.config.js](../eslint.config.js), [package.json](../package.json) |
| ЛР8 | Тестування | Тест-план (16 тест-кейсів), 54 тести Jest: 44 модульні, 10 інтеграційних | [test_plan.docx](test_plan.docx), [tests/](../tests/), [jest.config.js](../jest.config.js) |
| ЛР9 | CI/CD | Workflow GitHub Actions, значок статусу, Project Portfolio | [ci.yml](../.github/workflows/ci.yml), [Actions](https://github.com/kdkhokhlovfitis25-star/lab-equipment-booking/actions) |

## Ключові показники

| Показник | Значення |
|----------|----------|
| User Stories / функціональні / нефункціональні вимоги | 13 / 32 / 13 |
| Спринти | 5 двотижневих, 07.12.2026–14.02.2027 |
| Реалізовано | US-001 «Перегляд каталогу зі статусами» |
| Найдовша функція / найбільша цикломатична складність | 14 рядків / 3 (пороги: 20 і 10) |
| Автоматичні тести | 54, усі проходять |
| Покриття рядків модулів каталогу | 100 % |
| Mutation score (Stryker) | 98,44 % |

## Ключові рішення проєкту

- **GitHub Flow.** Кожна зміна потрапляє в `main` через гілку й Pull Request; повідомлення комітів – за Conventional Commits.
- **Класичні скрипти замість модулів ES.** Сторінки відкриваються прямо з диска без сервера, а браузери блокують модулі ES на таких сторінках.
- **DOM API замість innerHTML.** Картки будуються через `createElement` і `textContent`, тому назва з HTML-кодом не виконається (виправлення XSS із code review в ЛР 6).
- **Демонстраційні дані до появи API.** Каталог читає `src/js/data/kits.js`; у Sprint 2 його замінить запит `GET /api/kits`, і змінити доведеться лише джерело даних.
- **Пороги якості в ESLint.** Складність ≤ 10, довжина функції ≤ 20 рядків, вкладеність ≤ 3, дублювання < 5 %; перевірка `npm run quality`.
- **Jest із jsdom.** Скрипти сторінки тестуються без браузера; тести посилено мутаційним тестуванням.
- **CI на GitHub Actions.** Перевірки й тести запускаються для кожного Pull Request на Node.js 24 і 26.
- **Цільовий стек серверної частини.** Node.js 26 LTS, Express і SQLite.

## Використання ШІ у проєкті

- ЛР1: Claude – варіанти ідеї проєкту й чернетки проєктних документів; підключено GitHub Copilot через GitHub Education.
- ЛР2: Claude – основа User Stories і перевірка вимог на повноту й несуперечливість.
- ЛР3: Claude – первинна пріоритизація за MoSCoW і перелік ризиків.
- ЛР4: Claude – сценарій процесу, чернетка BPMN-XML і перевірка діаграми.
- ЛР5: Claude – чернетки PlantUML-коду трьох UML-діаграм, які потім виправлено вручну.
- ЛР6: GitHub Copilot – підказки коду й code review; Claude – code review, що виявив вразливість XSS.
- ЛР7: Claude – аналіз метрик і code smells, SOLID-аналіз, пропозиції рефакторингу.
- ЛР8: Claude – тест-кейси й unit-тести (2 з 6 тестів прийнято); GitHub Copilot – команда `/tests`.
- ЛР9: Claude – чернетка workflow GitHub Actions.

Усі результати ШІ перевірено вручну; рішення ухвалено автором проєкту.
