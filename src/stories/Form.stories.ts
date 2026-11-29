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
