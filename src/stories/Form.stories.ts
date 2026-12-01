import type { Meta, StoryObj } from '@storybook/html-vite';
import { h, ic } from './sb';

const meta: Meta = {
  title: 'Components/Form',
  parameters: {
    docs: {
      description: {
        component: [
          'Fields: `.ak-field` > `.ak-label` + control + `.ak-hint` / `.ak-error` (tied with `aria-describedby`, invalid state via `aria-invalid="true"`).',
          '',
          'Controls: `.ak-input` (40px; `--sm` 32px for toolbars), `.ak-textarea` (grows with content), `.ak-select > select`, `.ak-input-group`, `.ak-check`, `.ak-switch`, `.ak-stepper`. `.ak-form` keeps a 16px rhythm.',
          '',
          '- Label above the field; a placeholder never replaces it.',
          '- Field limits (format, size) are visible next to the field before the error happens.',
          '- Disabled stays readable; say why next to it.'
        ].join('\n')
      }
    }
  }
};
export default meta;

export const FieldStates: StoryObj = {
  name: 'Field states',
  render: () =>
    h(`<div class="ak-form" style="max-width:480px">
      <div class="ak-field"><label class="ak-label" for="f-name">Название</label><input class="ak-input" id="f-name" placeholder="Например, «Промышленные клавиатуры»"></div>
      <div class="ak-field"><label class="ak-label" for="f-url">URL <span class="ak-label__hint">латиница, цифры и дефис</span></label>
        <input class="ak-input" id="f-url" value="kontakty" aria-invalid="true" aria-describedby="f-url-err"><p class="ak-error" id="f-url-err">URL уже занят страницей «Контакты»</p></div>
      <div class="ak-field"><label class="ak-label" for="f-tpl">Шаблон</label><input class="ak-input" id="f-tpl" value="Статические страницы" disabled aria-describedby="f-tpl-hint"><p class="ak-hint" id="f-tpl-hint">Задаётся типом страницы</p></div>
      <div class="ak-field"><label class="ak-label" for="f-full">Полный URL</label><input class="ak-input" id="f-full" value="/promishlennie-klaviaturi" readonly></div>
      <div class="ak-field"><label class="ak-label" for="f-desc">Мета-описание</label><textarea class="ak-textarea" id="f-desc" maxlength="160" aria-describedby="f-desc-hint"></textarea><p class="ak-hint" id="f-desc-hint">До 160 символов — столько показывают поисковики</p></div>
    </div>`)
};

export const SelectsAndChoices: StoryObj = {
  name: 'Select, checkbox, radio, switch',
  render: () =>
    h(`<div class="ak-form" style="max-width:480px">
      <div class="ak-field"><label class="ak-label" for="f-type">Тип</label><div class="ak-select"><select id="f-type"><option>Статические страницы</option><option>Новости</option><option>Продукция</option></select></div></div>
      <fieldset class="ak-check-group"><legend class="ak-label">Показывать в меню</legend>
        <label class="ak-check"><input type="checkbox" checked> Главное меню</label>
        <label class="ak-check"><input type="checkbox"> Подвал <small class="ak-check__hint">в колонке «Компания»</small></label>
        <label class="ak-check"><input type="checkbox" disabled> Мобильное меню (нет в шаблоне)</label>
      </fieldset>
      <fieldset class="ak-check-group ak-check-group--inline"><legend class="ak-label">Индексировать</legend>
        <label class="ak-check"><input type="radio" name="idx" checked> Да</label><label class="ak-check"><input type="radio" name="idx"> Нет</label>
      </fieldset>
      <label class="ak-switch"><input type="checkbox" role="switch" checked> Опубликовать</label>
      <label class="ak-switch"><input type="checkbox" role="switch" disabled> Закрепить на главной (нужен баннер)</label>
    </div>`)
};

export const InputGroupAndStepper: StoryObj = {
  name: 'Input group & stepper',
  render: () =>
    h(`<div class="ak-form" style="max-width:480px">
      <div class="ak-field"><label class="ak-label" for="f-slug">Адрес</label><div class="ak-input-group"><span class="ak-input-group__addon">smart-ek.ru/</span><input class="ak-input" id="f-slug" value="kontakty"></div></div>
      <div class="ak-field"><label class="ak-label" for="f-img">Картинка</label><div class="ak-input-group"><input class="ak-input" id="f-img" value="/storage/banners/main.webp" readonly><button class="ak-btn" type="button">${ic('image')} Выбрать</button></div></div>
      <div class="ak-field"><label class="ak-label" for="f-date">Дата начала публикации</label><input class="ak-input" id="f-date" type="date" style="max-width:220px"></div>
      <div class="ak-field"><label class="ak-label" for="f-order">Порядок</label>
        <div class="ak-stepper"><button class="ak-btn" type="button" data-ak-step="-1" aria-label="Меньше">${ic('minus')}</button><input id="f-order" type="number" value="0" min="-10" max="10" step="1"><button class="ak-btn" type="button" data-ak-step="1" aria-label="Больше">${ic('plus')}</button></div></div>
      <div class="ak-field"><label class="ak-label" for="f-search">Поиск (тулбар)</label><input class="ak-input ak-input--sm" id="f-search" type="search" placeholder="Название или URL"></div>
    </div>`)
};

const vendors = ['Analog Devices', 'Espressif', 'Infineon', 'Microchip', 'Nexperia', 'Nuvoton', 'NXP', 'onsemi', 'Renesas', 'ROHM', 'STMicroelectronics', 'Texas Instruments', 'Toshiba', 'Vishay', 'Winbond'];
const opts = (list: string[], selected: string[] = []) =>
  list.map((v) => `<option value="${v}"${selected.includes(v) ? ' selected' : ''}>${v}</option>`).join('');

export const Combobox: StoryObj = {
  name: 'Combobox (select with search)',
  parameters: {
    docs: {
      description: {
        story: [
          '`<select data-ak-combobox>` — a native select enhanced by `init()`: type to filter, ↓/↑ and Enter to choose, Escape to close. The select stays in the form and posts the value; its `id` moves to the text input, so `<label for>` keeps working.',
          '',
          '- `multiple` — chosen values become chips; Backspace in the empty input removes the last one.',
          '- `data-ak-combobox="tags"` — the user can add their own value (Enter or «,»).',
          '- `<optgroup>` — group headings; `data-ak-description` on an option — a muted second line.',
          '- Changed the select from code? Dispatch `change` on it or call `refreshCombobox(select)`.'
        ].join('\n')
      }
    }
  },
  render: () =>
    h(`<div class="ak-form" style="max-width:480px">
      <div class="ak-field"><label class="ak-label" for="cb-parent">Родительский пункт</label>
        <select id="cb-parent" data-ak-combobox><option value="0">Нет</option><option value="1" selected>О компании</option><option value="2">Продукция</option><option value="3">Новости</option><option value="4">Контакты</option></select></div>
      <div class="ak-field"><label class="ak-label" for="cb-type">Тип блока</label>
        <select id="cb-type" data-ak-combobox>
          <optgroup label="Витрины"><option value="showcase">Витрина</option><option value="list" data-ak-description="во всю длину с содержимым">Список</option></optgroup>
          <optgroup label="Формы"><option value="form">Форма заявки</option><option value="custom" data-ak-description="тексты письма — из блока">Произвольная форма</option></optgroup>
        </select></div>
      <div class="ak-field"><label class="ak-label" for="cb-vendors">Производители</label>
        <select id="cb-vendors" name="vendors[]" multiple data-ak-combobox aria-describedby="cb-vendors-hint">${opts(vendors, ['Nuvoton', 'Renesas'])}</select>
        <p class="ak-hint" id="cb-vendors-hint">Начните вводить название</p></div>
      <div class="ak-field"><label class="ak-label" for="cb-emails">E-mails для уведомлений</label>
        <select id="cb-emails" name="emails[]" multiple data-ak-combobox="tags" data-placeholder="Введите адрес и нажмите Enter"><option selected>sales@example.ru</option></select></div>
      <div class="ak-field"><label class="ak-label" for="cb-off">Шаблон</label>
        <select id="cb-off" data-ak-combobox disabled aria-describedby="cb-off-hint"><option>Статические страницы</option></select>
        <p class="ak-hint" id="cb-off-hint">Задаётся типом страницы</p></div>
    </div>`)
};

export const DateField: StoryObj = {
  name: 'Date',
  parameters: {
    docs: {
      description: {
        story:
          '`input[data-ak-date]` in an `.ak-input-group` with a `[data-ak-date-open]` button: the field keeps the site format (`dd.mm.yyyy` by default, or the format in `data-ak-date`), the button and Alt+↓ open the browser calendar. Typed «1.2.26» becomes «01.02.2026».'
      }
    }
  },
  render: () =>
    h(`<div class="ak-form" style="max-width:320px">
      <div class="ak-field"><label class="ak-label" for="d-start">Дата публикации</label>
        <div class="ak-input-group"><input class="ak-input" id="d-start" value="16.10.2026" data-ak-date inputmode="numeric" autocomplete="off" aria-describedby="d-start-hint">
          <button type="button" class="ak-btn ak-btn--icon" data-ak-date-open aria-label="Выбрать дату">${ic('calendar')}</button></div>
        <p class="ak-hint" id="d-start-hint">дд.мм.гггг</p></div>
      <div class="ak-field"><label class="ak-label" for="d-end">Дата окончания</label>
        <div class="ak-input-group"><input class="ak-input" id="d-end" data-ak-date inputmode="numeric" autocomplete="off">
          <button type="button" class="ak-btn ak-btn--icon" data-ak-date-open aria-label="Выбрать дату">${ic('calendar')}</button></div></div>
    </div>`)
};
