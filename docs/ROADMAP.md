# План разработки ace-ui-kit

Цель — свой UI-kit для админок вместо Ace Admin (jharrvis/ace-admin-template), пригодный для
переиспользования в разных проектах. Первый потребитель — админка smart-ek.ru.

## Что есть сейчас (smart-ek.ru)

- **Ace 1.x (2013) на Bootstrap 3.0.0**: `ace.min.css`, `ace-skins.min.css`, `ace-ie.min.css`,
  `bootstrap.min.css/js`, Font Awesome 4, Open Sans. Подключаются в `app/@modules/assets/hooks.php`.
- **jQuery 1.10 + migrate + jQuery UI**, все плагины из `public_html/js/admin/plugins` грузятся
  автоматически целиком: select2, bootstrap-datepicker, daterangepicker, timepicker, colorpicker,
  duallistbox, fuelux spinner, knob, inputlimiter, autosize, maskedinput, typeahead-bs2,
  CKEditor 4, CodeMirror 5, elFinder.
- **Разметка** сосредоточена в ~25 Blade-партиалах `app/@views/admin/common/*` (widget*, field,
  table, btn*, actions, bc, sidebar, header, confirmDelete, per_page, publish, dates) — это главный
  рычаг миграции: переписали партиал — обновились все экраны.
- Чаще всего используются: `fa`, `row`/`col-xs-*`, `btn*`, `form-group`, `widget-*`, `dropdown-*`,
  `input-group`, `text-*`; JS Bootstrap — через `data-toggle` (modal, dropdown, tab).
- На сайте **принудительный CSP** — kit не должен требовать inline-скриптов, `eval` и
  inline-стилей из JS.
- `@frontend_admin` (Vite + TS + Tailwind 3) уже есть, но пока почти пустой — туда и подключим kit.

## Принципы

1. **Framework-agnostic**: CSS + ванильный TS, без jQuery и React. Поведение — декларативно через
   `data-ak-*` и `init({ root })`. React-обёртки при необходимости — отдельным subpath позже.
2. **Токены = CSS custom properties** (`--ak-*`). Тема проекта — переопределение переменных, без
   пересборки. Стартовая палитра повторяет Ace (blue skin), чтобы миграция была визуально тихой.
3. **Префикс `ak-`** у всех классов: kit живёт на одной странице с legacy CSS во время перехода.
4. **Два слоя**: `@apo100l/ace-ui-kit/css` — новые компоненты; `@apo100l/ace-ui-kit/compat.css` —
   стили для старой разметки Ace/BS3 на токенах kit, чтобы выкинуть `ace.min.css` до
   переписывания всех шаблонов.
5. **Доступность и CSP по умолчанию**: `:focus-visible`, aria-атрибуты, клавиатура, нативные
   элементы (`<dialog>`, `<details>`, `popover`) вместо самописных там, где хватает.
6. **SemVer**: `0.x`, пока API нестабилен; публикация только через GitHub Release с provenance.

## Этапы

### 0. Инфраструктура — в этом коммите
- [x] Репозиторий, сборка Vite (ESM + CSS + d.ts), SCSS-токены.
- [x] CI: typecheck, build, `npm pack --dry-run` на PR и push в `main`.
- [x] Публикация в npm по GitHub Release (`publish.yml`), trusted publishing + provenance,
      prerelease → dist-tag `next`.
- [x] Первая публикация `0.0.1` вручную, trusted publisher настроен, `0.0.2` опубликована из CI.
- [x] Storybook (`@storybook/html-vite`) вместо demo-страницы; деплой на GitHub Pages на каждый push в `main`.

### 1. Инвентаризация и токены
- [x] Скрипт-инвентаризатор `scripts/inventory/` (классы, `data-*`, вызовы плагинов, ассеты →
      «класс → где используется → чем заменяем»). Отчёт по smart-ek лежит в репозитории smart-ek:
      `docs/admin-ui-inventory/report.md`. Итог первого прогона: 163 файла, 228 классов
      (BS3-компоненты — 506 употреблений, иконки — 194, Ace — 189, сетка — 125), 10 плагинов.
- [ ] Эталонные скриншоты ключевых экранов админки (список, редактирование страницы, меню,
      пользователи, формы, настройки, логин) — база для визуальной регрессии.
- [ ] Полный набор токенов: цвета (+ состояния), типографика, отступы, радиусы, тени, z-index,
      брейкпоинты; тёмная тема — опционально.
- [ ] Решение по иконкам: оставить FA4 на время миграции, целевой вариант — SVG-спрайт.

### 2. Базовые компоненты `ak-*`
- [ ] Каркас: navbar, sidebar (со сворачиванием и мобильным режимом), breadcrumbs, page header,
      content.
- [ ] Минимальная сетка/утилиты (flex/grid, отступы) — только то, что реально нужно.
- [ ] Кнопки и группы (заложены), dropdown, badge/label, alert (заложен), toast.
- [ ] Формы: input, textarea, select, checkbox/radio, switch, input-group, field (label + error +
      hint), number stepper.
- [ ] Таблица: заголовок, пустое состояние, пагинация, per-page, действия в строке.
- [ ] Widget/card: header, toolbar, body (замена `widget-box`).
- [ ] Tabs, modal на `<dialog>` (замена `confirmDelete`), tooltip.
- [ ] История Storybook на каждый компонент и каждое состояние.

### 3. Compat-слой и отказ от Ace CSS
- [ ] Покрыть в `compat.css` классы из инвентаризации (этап 1).
- [ ] Убрать `ace.min.css`, `ace-skins.min.css`, `ace-ie.min.css` → сверка со скриншотами.
- [ ] Заменить JS Bootstrap 3 (modal/dropdown/tab через `data-toggle`) на поведения kit.
- [ ] Убрать `bootstrap.min.css/js` и `typeahead-bs2`.

### 4. Замена jQuery-плагинов
| Сейчас | Замена |
|---|---|
| select2 | Tom Select (без jQuery) |
| datepicker / daterangepicker / timepicker | нативные `input[type=date/time]` или лёгкий vanilla-календарь |
| colorpicker | `input[type=color]` |
| duallistbox | компонент `ak-transfer` |
| fuelux spinner | `ak-stepper` на `input[type=number]` |
| maskedinput | imask |
| autosize | CSS `field-sizing: content` + fallback |
| inputlimiter | `maxlength` + счётчик `ak-field` |
| knob, typeahead-bs2 | убрать |
| jQuery UI (sortable и пр.) | SortableJS |
| **CKEditor 4 (EOL, без патчей безопасности)** | CKEditor 5 или TipTap — отдельный трек, приоритетно |
| CodeMirror 5 | CodeMirror 6 |
| elFinder | оставить изолированно (тянет jQuery/jQuery UI), позже — свой файловый менеджер |

Плагины — **не в ядре kit**: адаптеры подключаются отдельными entry (`@apo100l/ace-ui-kit/select`
и т.п.), чтобы проекты без них не тащили лишнего.

### 5. Внедрение в smart-ek.ru
- [ ] `npm i @apo100l/ace-ui-kit` в `@frontend_admin`, импорт CSS/`init()` в `app.tsx`.
- [ ] Переписать партиалы `app/@views/admin/common/*` на `ak-*` (по одному, с ручным смоук-тестом
      затронутых роутов).
- [ ] Убрать legacy-ассеты из `app/@modules/assets/hooks.php` и автоподключение всей папки плагинов.
- [ ] Деплой через `scripts/deploy.sh --frontend-admin`.
- [ ] Удалить `public_html/css/admin/*` и `public_html/js/admin/*`, когда на них не останется ссылок.

### 6. Переиспользование
- [ ] Подключение в других админках (inside-tv, vostok и др.) с собственной темой через токены.
- [ ] Документация: README с примерами разметки, docs-страницы в Storybook, CHANGELOG.
- [ ] Идея: отдельный composer-пакет с Blade-партиалами под kit для Laravel 4.2-проектов.

## Выпуск версии

1. Обновить `version` в `package.json` (`npm version patch|minor|prerelease --no-git-tag-version`),
   описать изменения в `CHANGELOG.md`, смёржить в `main`.
2. Создать GitHub Release с тегом `vX.Y.Z` (для `X.Y.Z-beta.N` — отметить pre-release).
3. Workflow `publish.yml` проверит соответствие тега версии, соберёт и опубликует пакет с provenance.

## Риски

- CKEditor 4 без обновлений безопасности — поднимать в приоритете вне зависимости от kit.
- elFinder и часть админских страниц завязаны на jQuery UI — jQuery уйдёт последним.
- Bootstrap 3 JS (модалки, дропдауны) используется через `data-toggle` — замена до удаления
  `bootstrap.min.js`, иначе тихо сломаются кнопки.
- CSP: проверять каждую замену плагина на отсутствие inline-стилей/`eval`.
