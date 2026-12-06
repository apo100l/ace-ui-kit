# План разработки ace-ui-kit

Цель — свой UI-kit для админок вместо Ace Admin (jharrvis/ace-admin-template), пригодный для
переиспользования в разных проектах. Первый потребитель — админка smart-ek.ru.

## Статус и следующие шаги

_Обновлено 2026-12-03, выпущена **0.11.0** (каркас `.ak-app` для smart-ek, CMS-42; 0.10.0 — вид «строками» для `.ak-nav`, CMS-41); smart-ek работает на kit 0.10.0 в проде, включая формы редактирования и сводку мониторинга;
старые CSS/JS Ace и Bootstrap 3 из smart-ek удалены (PR #131) — этап 5 закрыт полностью; select2, bootstrap-datepicker,
elFinder и jQuery UI заменены (PR #132–#133), админка без jQuery (PR #134), журнал действий (PR #135) с копией в infra (PR #136), вход по коду из письма (PR #137), страница «Блоки» (PR #138)._

Готово: этапы 0, 1, 2, 3 и 5. Kit: токены и темы (`dark`, `ace`), компоненты (кнопки, бейджи, alert, карточка,
формы, таблица, модалка, меню, вкладки, каркас, вход `ak-auth`, карточка пользователя), иконки Lucide,
compat-слой CSS + JS вместо Ace/Bootstrap 3, toast, tooltip, загрузка файла, Storybook на GitHub Pages,
публикация в npm через trusted publishing.

После аудита UI/UX smart-ek (отчёт — `docs/admin-ui-audit-2026-11-30.md` в smart-ek) в kit добавлено:
- 0.3.1 — контраст палитры Ace до WCAG AA, перенос `.label` по словам;
- 0.4.0 — части таблиц для серверных списков: `--page-sticky`, сортировка ссылками `th > a`, `.ak-per-page`,
  `.ak-btn--danger-quiet`, `.ak-tags`, `.ak-table__id`, `.ak-nowrap` / `.ak-tabular` / `.ak-truncate`;
- 0.5.0 — сайдбар старой разметки выезжает на узких экранах (`.menu-toggler`, `bindDrawer()`), шапка
  помещается на телефоне;
- 0.6.0 — вид навигации как в apo100l.cms (`<html data-ak-nav="rows">`), `.ak-sidebar-profile`;
- 0.6.1 — таблица `--page-sticky`, которая не помещается, снова прокручивается (`stickyTables()`);
- 0.7.0 — из форм smart-ek: шапка записи `.ak-page-header--record`, копирование `data-ak-copy` /
  `data-ak-copy-from` с тостом (`copyText()`), бейдж-кнопка `.ak-badge--copy`;
- 0.9.0 — вместо select2 и bootstrap-datepicker в формах smart-ek: combobox `select[data-ak-combobox]` (поиск,
  группы, чипы, теги, подпись под пунктом) и дата `input[data-ak-date]` (формат сайта + календарь браузера);
- 0.11.0 — для каркаса `.ak-app` в smart-ek (CMS-42): ячейка бренда `.ak-topbar__start`, двухстрочная подпись
  `.ak-topbar__label`, затемнение и фокус у выезжающего сайдбара;
- 0.10.0 — вид «строками» для `.ak-nav` (`data-ak-nav="rows"`), чтобы меню сайдбара smart-ek ушло с `.nav-list`
  (CMS-41); FA-иконки в `.ak-nav__item` через compat; история *Components/Navigation*;
- 0.8.0 — со сводки мониторинга smart-ek: плитки `.ak-stats` / `.ak-stat`, график тренда `.ak-trend` со слоем
  наведения и клавиатуры (`trends()`), токен `--ak-color-chart` (проверен по правилам графиков в каждой теме).

smart-ek в проде (последняя выкладка `20261201-192025-5a9cb89`, PR #97–#141; kit 0.7.0 — PR #119, 0.8.0 — PR #129,
0.9.0 — PR #132): все пять пакетов аудита,
списки на общем `admin/common/list_card` + `table` (поиск, сортировка, пагинация под таблицей), выезжающее
меню на телефоне, сайдбар «строками» с карточкой пользователя, язык и «Очистить кэш» в шапке, успешные
сообщения тостами, отметка «обработано» у заявок и её колонки в выгрузке Excel. Откат:
`bash scripts/deploy.sh --rollback` в smart-ek.

Формы редактирования smart-ek на `ak-*` (2026-12-01, PR #110–#113, #116) — по *Examples/Screens → Edit: page*:
- страница, блок, пункт меню, пользователь, строка локализации: `ak-page-header` (название, статус, «Сохранить»),
  `ak-split` — слева содержимое (у страницы — `ak-tabs` «Содержимое» / «SEO»), справа карточки (`ak-stack`);
- поля — `ak-field` / `ak-label` / `ak-hint` / `ak-error` (с `aria-invalid` / `aria-describedby`), `ak-stepper`
  вместо Ace-спиннера, `ak-switch` вместо выпадашек Да/Нет, `ak-input-group` для дат и полей «Копировать»;
- CodeMirror в скрытой вкладке пересчитывается по `ak:tab-change`; копирование кодов (`@block[…]`, `@i18n[…]`)
  в формах и по клику в колонках списков — с `toast()`.

Админка smart-ek после 0.7.0 (2026-12-01, PR #114–#141; на kit не влияет, но важно для подключения других админок):
- сообщения валидации на русском с подписями полей (`app/lang/ru`, `admin_validator()`), язык админки — настройка
  `cms.lang.admin_locale`;
- код сайта отделён от CMS: `app/@site` (модуль `@site`), общее — в модулях `metrics` (метрики и сводка
  мониторинга на главной), `page` (кеш страниц), `form` (антиспам, автоответ, состав заказа), `seo`;
- аналитика админки без сторонних сервисов: `admin_requests_total`, `admin_logins_total` в модуле `metrics`
  (Grafana в infra); счётчик Яндекс Метрики из админки убран (PR #130), на публичном сайте он остаётся;
- главная админки (PR #129): сводка мониторинга на плитках `.ak-stats` / `.ak-stat` (статус — бейдж со словом)
  и графиках `.ak-trend` из 0.8.0 вместо своих плиток и спарклайна;
- формы (PR #132): выпадающие списки и теги — combobox kit 0.9.0, даты — `input[data-ak-date]`;
- файловый менеджер (PR #133) — свой вместо elFinder, на классах kit (`ak-table`, `ak-dialog`, `toast()`), код —
  `@frontend_admin/src/admin/file-manager.ts` + модуль `fileManager`: папки, поиск, загрузка перетаскиванием
  (в менеджер и прямо на поле «Превью»), окно выбора для полей и для CKEditor, реестр файлов `attachments`,
  ограничения типов и размеров в конфиге модуля. Кандидат в kit, когда понадобится второй админке;
- без jQuery (PR #134): редакторы полей — `src/admin/editors.ts`, меню сайдбара — compat kit `ace: true`;
- журнал действий (PR #135, модуль `audit`): вход и выход, создание / изменение / удаление с «было → стало»,
  файлы; страница «Журнал действий» (фильтры, `ak-table`, combobox и дата kit), карточка «Активность» на главной,
  «Последний вход» со страной по IP в списке пользователей. Карточка «Активность» (лента: объект, аватар,
  кто / что / когда, подробности) — кандидат в kit как `.ak-activity`;
- копия журнала в infra (PR #136, на kit не влияет): infra забирает `/internal/audit-export/` в VictoriaLogs,
  дашборд Grafana «Журнал админок» (все сайты, хранение 3 года); сборщик под наблюдением — метрики, алерты
  `AuditCollectorStale` / `AuditCollectorDown` в infra-чат, плитка «Последний сбор»;
- двухфакторный вход (PR #137): после пароля 6-значный код на почту (Resend, `security_2fa@apo100l.ru`);
  второй экран на том же `.ak-auth` (общий макет `admin/login/layout`), поле кода принимает любую вставку;
  лимиты писем с кодом и блокировка IP за частые входы (PR #141), алерты в infra-чат;
- «Блоки» (PR #138): один пункт сайдбара вместо 11 групп; `/admin/block/` — типы блоков карточками `ak-card`
  по группам с описаниями, счётчиками, кодом вставки и поиском (группы и тексты — `blockGroups` / `blockInfo`
  в конфиге сайта). Каталог «карточка группы + список с описанием и действием» — кандидат в kit;
  исправлены формы блоков (PR #139, на kit не влияет); «Витрины. Прочие» оставлены по техзаданию (PR #140).

Используется из kit: `init()` (tabs, stepper, toast, tooltip, copy, trends, combobox, date, dialog), классы форм, карточек и каркаса.
Повторяющиеся на smart-ek части перенесены в kit: шапка записи и копирование кода — 0.7.0, плитки и графики
мониторинга — 0.8.0. Своего CSS в smart-ek осталось немного (`admin.scss`: сетка графиков, поля файла и даты).

Дальше (кандидаты, решает владелец):
- подключить kit в другие админки на этой CMS (inside-tv, vostok) — вместе с общими модулями smart-ek
  (`metrics`, `page`, `form`, `seo`, `admin`): их уже можно переносить без кода сайта. Отложено владельцем
  (2026-12-01, inside-tv — «пока не нужно»);
- лента активности (`.ak-activity`) в kit — по разметке карточки «Активность» smart-ek;
- файловый менеджер smart-ek → компонент kit (разметка и поведение; API — контракт для бэкенда), если его
  захотят в другой админке;
- CKEditor 4 без обновлений безопасности (см. «Риски»).


Исходный план этапа 5:

1. **Этап 5 — подключить kit в smart-ek на compat-слое** (быстрее всего даёт результат на проде):
   ветка в smart-ek → `npm i @apo100l/ace-ui-kit` в `@frontend_admin` → импорт `css` + `compat.css` +
   `initCompat()` в `app.tsx`, `--ak-sidebar-width: 300px`, `data-ak-theme` по решению → убрать из
   `app/@modules/assets/hooks.php` `ace*.css`, `bootstrap.min.css/js`, `typeahead-bs2`, `custom.css`
   (перенести нужное из него) → смоук всех экранов из `docs/admin-ui-inventory/baseline/` → деплой
   `scripts/deploy.sh --frontend-admin`.
2. Затем переписать партиалы `app/@views/admin/common/*` smart-ek на компоненты `ak-*` по примерам
   *Examples/Screens* в Storybook.

Открытые вопросы к владельцу:
- Папка `docs/admin-ui-inventory/` в smart-ek остаётся локальной (решение владельца), исключена через
  `.git/info/exclude`.
- Тема smart-ek: палитра `ace` (решение владельца 2026-12-01, после пробы нейтральной).

Как проверять compat на живой админке без правки Blade: локальный Docker (`docker compose up -d`,
`localhost:8092/admin/`), в DevTools отключить `link` на `ace*.css` / `bootstrap.min.css` /
`css/admin/custom.css` и подключить `dist/ace-ui-kit.css` + `dist/ace-compat.css` через
`new CSSStyleSheet()` → `document.adoptedStyleSheets` (CSP сайта это пропускает). Персональные данные в
таблицах и значения в настройках маскировать перед снимками.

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

## Что уже сделано в apo100l.cms (ветка `develop`) — берём за основу

Та же CMS (smart-ek — её форк), админка уже частично мигрирована (`@frontend/admin`):

- **Compat-слой готов на Tailwind:** классы Bootstrap/Ace оставлены как контракт Blade/PHP, а стили
  для них сгенерированы в `src/styles/admin-components.scss` и `admin-layout.scss` (сетка `row/col-*`,
  `btn*`, `form-*`, `input-group`, `table`, `nav-tabs`, `dropdown`, `modal`, `alert`, `label`, navbar,
  sidebar с подменю, drawer фильтров, диалог подтверждения удаления).
- **Bootstrap JS заменён** нативными контроллерами `src/admin/ui-controls.ts` (`data-toggle` dropdown /
  modal / tab, `data-dismiss`, Escape, backdrop, событие `admin:modal-shown`).
- **Плагины:** CKEditor 4 → **Jodit**; elFinder → **свой файловый менеджер** (TS + API на Laravel в
  пределах `public_html/storage`); bootstrap-datepicker → **vanillajs-datepicker**; fuelux spinner →
  нативный; Select2, CodeMirror 5, Font Awesome 4.7 — из npm. timepicker, daterangepicker, typeahead,
  autosize, inputlimiter, knob, maskedinput, duallistbox, colorpicker, tags — удалены как
  неиспользуемые.
- Golos Text, тёмная тема (класс `admin-dark` + cookie), профиль пользователя в сайдбаре.

Что kit делает иначе: без Tailwind (чистые SCSS на `--ak-*`, чтобы подключаться в любую админку), и
по принципам из `docs/PRINCIPLES.md` — нейтральная шапка вместо `slate-900`, серая «пилюля» активного
пункта вместо синей заливки, заголовок таблицы без серой полосы, одна залитая кнопка на экран.

## Принципы

1. **Framework-agnostic**: CSS + ванильный TS, без jQuery и React. Поведение — декларативно через
   `data-ak-*` и `init({ root })`. React-обёртки при необходимости — отдельным subpath позже.
2. **Токены = CSS custom properties** (`--ak-*`). Тема проекта — переопределение переменных, без
   пересборки. Базовая тема нейтральная; тема `ace` повторяет палитру Ace, чтобы миграция была
   визуально тихой. Подробно — `docs/PRINCIPLES.md`.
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
- [x] Эталонные скриншоты 12 экранов (локальный Docker, 1440px, персональные данные замаскированы) —
      в репозитории smart-ek: `docs/admin-ui-inventory/baseline/`.
- [x] Принципы из дизайн-скиллов → `docs/PRINCIPLES.md`.
- [x] Полный набор токенов: поверхности, линии, текст, действия, статусы, типографика, отступы,
      радиусы, размеры, тени, z-index, движение; брейкпоинты в SCSS; темы `dark` и `ace`.
- [x] Иконки: Lucide, SVG-спрайт из `src/icons/icons.json` (69 иконок, карта замен Font Awesome),
      `ak-icon` + `icon()`; инвентаризация подставляет замену для каждого `fa-*` — все 48 иконок
      smart-ek покрыты.

### 2. Базовые компоненты `ak-*`
- [x] Каркас: `ak-app`, `ak-topbar`, `ak-sidebar` + `ak-nav` (группы на `<details>`, `aria-current`),
      `ak-breadcrumbs`, `ak-page-header`, `ak-main`; на узких экранах сайдбар — выезжающая панель
      (`data-ak-sidebar-toggle`, Escape, клик снаружи).
- [x] Раскладка: `ak-stack`, `ak-split` (основная колонка + 320px, складывается < 992px).
- [x] Кнопки (0.1.0), `ak-badge` (тона, dot, code, count), alert (0.1.0).
- [x] Формы: `ak-field`/`ak-label`/`ak-hint`/`ak-error` (`aria-invalid`, `aria-describedby`), `ak-input`,
      `ak-textarea`, `ak-select` (стрелка без data:-URI — CSP), `ak-input-group`, `ak-check`, `ak-switch`,
      `ak-stepper`, `ak-form`.
- [x] Таблица: `ak-table` (+ `--compact`, сортировка `aria-sort`, выбор строки, `ak-num`, primary,
      check, actions), `ak-table-wrap--sticky`, `ak-table-toolbar`, `ak-table-footer`, `ak-pagination`,
      `ak-empty`, загрузка `ak-skeleton`.
- [x] `ak-card` (header / title / meta / actions / body `--flush` / footer `--end`, `--muted`).
- [x] `ak-dialog` на `<dialog>` (`data-ak-dialog-open`, закрытие по подложке, блокировка прокрутки),
      `ak-menu` на Popover API (якорное позиционирование + JS-фолбэк, стрелки/Home/End),
      `ak-tabs` (WAI-ARIA, стрелки, roving tabindex).
- [x] Истории на каждый компонент и состояния + примеры экранов «Список» и «Редактирование» в каркасе
      (целевой вид партиалов smart-ek). Проверено в браузере: поведение меню/модалки/вкладок/степпера,
      мобильная ширина 390px без горизонтальной прокрутки.
- [x] Toast (`toast()` + flash из разметки `[data-ak-toast]`), tooltip (`data-ak-tooltip`), зона загрузки
      файлов `ak-file`.
- [x] Compat на общих миксинах (`scss/mixins/*`): `.form-control`, `.table`, `.widget-*`, `.label`,
      `.dropdown-menu` выглядят так же, как компоненты kit.
- [x] JS-фолбэк позиционирования меню проверен с отключённым CSS anchor positioning.
- [ ] Позже, по необходимости: выбор из файлового менеджера, date-picker (если нативного мало),
      сворачиваемый в иконки сайдбар.

### 3. Compat-слой и отказ от Ace CSS
- [x] `compat.css` на токенах kit без Tailwind (перенос `admin-components.scss` / `admin-layout.scss` из
      apo100l.cms + классы из инвентаризации smart-ek): base (вместо normalize/типографики Bootstrap),
      сетка, кнопки, формы (включая `input-icon`, `ace-spinner`, чекбоксы Ace), таблицы, пагинация,
      dropdown, вкладки, хлебные крошки, alert, label/badge, модалки, `widget-*`, каркас (navbar, sidebar с
      подменю и сворачиванием, page-header, login), утилиты Ace, скины Select2 / datepicker / CodeMirror.
- [x] `@apo100l/ace-ui-kit/compat` (JS) вместо `bootstrap.js`: `data-toggle` dropdown / modal / tab / pill,
      `data-dismiss` modal / alert, Escape, клик по подложке, фокус в модалку и обратно, стрелки в меню,
      клавиатурный доступ к `<a data-toggle>` без `href`, события `*.bs.*` через jQuery и `$.fn.modal`
      / `dropdown` / `tab`. Опция `ace: true` — сворачивание сайдбара, подменю, спиннер.
- [x] Проверено на локальной smart-ek без `ace*.css`, `bootstrap.min.css` и `custom.css` (kit подключён
      через constructable stylesheet, Blade не менялся): главная, список пользователей, меню с модалкой
      удаления, редактирование страницы. Снимки — smart-ek `docs/admin-ui-inventory/compat/`.
- [x] Убрать из smart-ek `ace.min.css`, `ace-skins.min.css`, `ace-ie.min.css`, `bootstrap.min.css/js`,
      `typeahead-bs2` — сделано (smart-ek PR #131, 2026-12-01), `--ak-sidebar-width: 300px` в `admin.scss`.
- Известно и отложено до этапа 5 (правка партиалов, а не CSS): заголовки таблиц с `td.center` над
      данными слева; номер строки как `<i class="text-info">`; инлайновые `style` в `actions.blade.php` и
      `choose_language.blade.php`; `onclick` в `menu.blade.php` (CSP).

### 4. Замена jQuery-плагинов
| Сейчас | Замена |
|---|---|
| select2 | пока Select2 из npm (как в apo100l.cms) + стили на токенах; позже Tom Select (без jQuery) |
| datepicker / daterangepicker / timepicker | vanillajs-datepicker (как в apo100l.cms); timepicker/daterangepicker — убрать |
| colorpicker | `input[type=color]` |
| duallistbox | компонент `ak-transfer` |
| fuelux spinner | `ak-stepper` на `input[type=number]` (нативный контроллер уже есть в apo100l.cms) |
| maskedinput | imask |
| autosize | CSS `field-sizing: content` + fallback |
| inputlimiter | `maxlength` + счётчик `ak-field` |
| knob, typeahead-bs2 | убрать |
| jQuery UI (sortable и пр.) | SortableJS |
| **CKEditor 4 (EOL, без патчей безопасности)** | **Jodit** (выбран и внедрён в apo100l.cms) — приоритетно |
| CodeMirror 5 | CodeMirror 5 из npm сейчас, CodeMirror 6 позже |
| elFinder | **свой файловый менеджер** из apo100l.cms (TS + API на Laravel) |

Плагины — **не в ядре kit**: адаптеры подключаются отдельными entry (`@apo100l/ace-ui-kit/select`
и т.п.), чтобы проекты без них не тащили лишнего.

### 5. Внедрение в smart-ek.ru
- [x] `npm i @apo100l/ace-ui-kit` в `@frontend_admin`, импорт CSS/`init()` в `app.tsx`.
- [x] Переписать партиалы `app/@views/admin/common/*` на `ak-*` (по одному, с ручным смоук-тестом
      затронутых роутов).
- [x] Убрать legacy-ассеты из `app/@modules/assets/hooks.php` и автоподключение всей папки плагинов
      (PR #131: подключаются явно только select2 и bootstrap-datepicker, им стили даёт compat-слой).
- [x] Деплой через `scripts/deploy.sh --frontend-admin`.
- [x] Удалить из `public_html/css/admin/*` и `public_html/js/admin/*` всё неиспользуемое (PR #131; на сервере —
      в `.deploy-backups/removed-legacy-admin-assets-*`). Остались `app.js`, select2, bootstrap-datepicker,
      CKEditor 4, CodeMirror, elFinder — их замена — отдельные задачи (см. «Риски»).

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
