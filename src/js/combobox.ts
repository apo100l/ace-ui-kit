// Combobox over a native <select>: search, groups, several values as chips, free values (tags).
//
//   <select name="vendors[]" multiple data-ak-combobox>…</select>          — choose from the list
//   <select name="emails[]" multiple data-ak-combobox="tags">…</select>     — and add your own values
//   <option value="1" data-ak-description="по макету">Списки</option>        — muted second line
//
// The select stays in the form (visually hidden) and remains the source of truth: the form posts it,
// `change` fires on it, and the select's id moves to the text input so <label for> keeps working.
// After changing the select from code, dispatch `change` on it (or call refreshCombobox()).
// ARIA: the input is role="combobox" with aria-activedescendant into a role="listbox" popover
// (top layer, so dialogs and scrolling cards don't clip it). Keys: ↓/↑ move, Enter chooses,
// Escape closes, Backspace in an empty input removes the last chip, «,» adds a tag.

const TEXT = {
  empty: 'Ничего не найдено',
  remove: 'Убрать',
  create: (q: string) => `Добавить «${q}»`
};
const GAP = 4;
const MAX_HEIGHT = 320;

interface Box {
  select: HTMLSelectElement;
  root: HTMLElement;
  control: HTMLElement;
  input: HTMLInputElement;
  list: HTMLElement;
  empty: HTMLElement;
  create: HTMLElement | null;
  tags: boolean;
  multiple: boolean;
  built: boolean;
  query: string;
  active: HTMLElement | null;
}

let bound = false;
let uid = 0;
let syncing = false;
const boxes = new WeakMap<HTMLSelectElement, Box>();
let openBox: Box | null = null;

const norm = (s: string): string => s.toLocaleLowerCase('ru').replace(/ё/g, 'е').replace(/\s+/g, ' ').trim();

function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls: string, attrs: Record<string, string> = {}): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  node.className = cls;
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  return node;
}

function boxOf(node: EventTarget | null): Box | null {
  const root = (node as Element | null)?.closest?.('.ak-combobox');
  const select = root?.querySelector<HTMLSelectElement>(':scope > select');
  return (select && boxes.get(select)) || null;
}

function optionOf(box: Box, item: Element): HTMLOptionElement | null {
  const i = Number((item as HTMLElement).dataset.index);
  return Number.isInteger(i) ? box.select.options[i] ?? null : null;
}

// ---------------------------------------------------------------- value → control

function renderValue(box: Box): void {
  const { select, control, input } = box;
  const selected = [...select.selectedOptions];
  if (box.multiple) {
    control.querySelectorAll('.ak-combobox__chip').forEach((chip) => chip.remove());
    for (const option of selected) {
      const chip = el('span', 'ak-combobox__chip', { 'data-index': String(option.index) });
      const label = el('span', 'ak-combobox__chip-label');
      label.textContent = option.text;
      const remove = el('button', 'ak-combobox__chip-remove', {
        type: 'button',
        tabindex: '-1',
        'aria-label': `${TEXT.remove}: ${option.text}`
      });
      remove.textContent = '×';
      remove.disabled = select.disabled;
      chip.append(label, remove);
      control.insertBefore(chip, input);
    }
    if (!box.query) input.value = '';
  } else if (!box.query) {
    input.value = selected[0]?.text ?? '';
  }
  if (box.built) {
    box.list.querySelectorAll<HTMLElement>('[role="option"][data-index]').forEach((item) => {
      item.setAttribute('aria-selected', String(!!optionOf(box, item)?.selected));
    });
  }
}

// ---------------------------------------------------------------- list

function build(box: Box): void {
  const { select, list } = box;
  list.replaceChildren();
  const addOption = (option: HTMLOptionElement, parent: HTMLElement) => {
    if (option.hidden || (box.multiple && option.value === '')) return;
    const item = el('div', 'ak-combobox__option', {
      role: 'option',
      id: `${list.id}-${option.index}`,
      'data-index': String(option.index),
      'aria-selected': String(option.selected)
    });
    if (option.disabled) item.setAttribute('aria-disabled', 'true');
    const label = el('span', 'ak-combobox__option-label');
    label.textContent = option.text;
    item.append(label);
    const description = option.dataset.akDescription;
    if (description) {
      const desc = el('span', 'ak-combobox__option-description');
      desc.textContent = description;
      item.append(desc);
    }
    item.dataset.search = norm(`${option.text} ${description ?? ''}`);
    parent.append(item);
  };
  for (const child of select.children) {
    if (child instanceof HTMLOptGroupElement) {
      const group = el('div', 'ak-combobox__group', { role: 'group' });
      const label = el('div', 'ak-combobox__group-label', { id: `${list.id}-g${uid++}`, role: 'presentation' });
      label.textContent = child.label;
      group.setAttribute('aria-labelledby', label.id);
      group.append(label);
      [...child.children].forEach((o) => o instanceof HTMLOptionElement && addOption(o, group));
      list.append(group);
    } else if (child instanceof HTMLOptionElement) {
      addOption(child, list);
    }
  }
  if (box.tags) {
    box.create = el('div', 'ak-combobox__option ak-combobox__option--create', { role: 'option', id: `${list.id}-new`, hidden: '' });
    list.append(box.create);
  }
  box.empty = el('div', 'ak-combobox__empty', { role: 'presentation', hidden: '' });
  box.empty.textContent = TEXT.empty;
  list.append(box.empty);
  box.built = true;
}

function items(box: Box): HTMLElement[] {
  return [...box.list.querySelectorAll<HTMLElement>('[role="option"]:not([hidden]):not([aria-disabled="true"])')];
}

function filter(box: Box): void {
  const q = norm(box.query);
  let exact = false;
  let shown = 0;
  box.list.querySelectorAll<HTMLElement>('[role="option"][data-index]').forEach((item) => {
    const match = !q || (item.dataset.search ?? '').includes(q);
    item.hidden = !match;
    if (match) shown++;
    if (q && norm(item.querySelector('.ak-combobox__option-label')?.textContent ?? '') === q) exact = true;
  });
  box.list.querySelectorAll<HTMLElement>('.ak-combobox__group').forEach((group) => {
    group.hidden = !group.querySelector('[role="option"]:not([hidden])');
  });
  if (box.create) {
    const show = !!q && !exact;
    box.create.hidden = !show;
    box.create.textContent = show ? TEXT.create(box.query.trim()) : '';
    if (show) shown++;
  }
  box.empty.hidden = shown > 0;
}

function setActive(box: Box, item: HTMLElement | null): void {
  box.active?.classList.remove('is-active');
  box.active = item;
  if (item) {
    item.classList.add('is-active');
    box.input.setAttribute('aria-activedescendant', item.id);
    item.scrollIntoView({ block: 'nearest' });
  } else {
    box.input.removeAttribute('aria-activedescendant');
  }
}

function place(box: Box): void {
  const r = box.control.getBoundingClientRect();
  const below = window.innerHeight - r.bottom - GAP - 8;
  const above = r.top - GAP - 8;
  const up = below < 160 && above > below;
  const height = Math.max(120, Math.min(MAX_HEIGHT, up ? above : below));
  const s = box.list.style;
  s.position = 'fixed';
  s.margin = '0';
  s.left = `${Math.round(r.left)}px`;
  s.width = `${Math.round(r.width)}px`;
  s.maxHeight = `${Math.round(height)}px`;
  if (up) {
    s.top = 'auto';
    s.bottom = `${Math.round(window.innerHeight - r.top + GAP)}px`;
  } else {
    s.bottom = 'auto';
    s.top = `${Math.round(r.bottom + GAP)}px`;
  }
}

function reposition(): void {
  if (openBox) place(openBox);
}

// ---------------------------------------------------------------- open / close / choose

function open(box: Box): void {
  if (box.select.disabled || openBox === box) return;
  if (openBox) close(openBox);
  if (!box.built) build(box);
  filter(box);
  box.list.showPopover();
  place(box);
  openBox = box;
  box.root.classList.add('is-open');
  box.input.setAttribute('aria-expanded', 'true');
  const selected = !box.multiple && box.list.querySelector<HTMLElement>('[aria-selected="true"]:not([hidden])');
  setActive(box, selected || items(box)[0] || null);
  window.addEventListener('scroll', reposition, true);
  window.addEventListener('resize', reposition);
}

function close(box: Box): void {
  if (openBox === box) {
    openBox = null;
    window.removeEventListener('scroll', reposition, true);
    window.removeEventListener('resize', reposition);
  }
  if (box.list.matches(':popover-open')) box.list.hidePopover();
  box.root.classList.remove('is-open');
  box.input.setAttribute('aria-expanded', 'false');
  setActive(box, null);
  box.query = '';
  renderValue(box);
}

function emit(box: Box): void {
  syncing = true;
  box.select.dispatchEvent(new Event('input', { bubbles: true }));
  box.select.dispatchEvent(new Event('change', { bubbles: true }));
  syncing = false;
}

function addTag(box: Box, raw: string): void {
  const value = raw.trim();
  if (!value) return;
  const existing = [...box.select.options].find((o) => norm(o.text) === norm(value));
  const option = existing ?? new Option(value, value);
  if (!existing) box.select.append(option);
  option.selected = true;
  box.built = false;
}

function choose(box: Box, item: HTMLElement): void {
  if (item === box.create) {
    addTag(box, box.query);
  } else {
    const option = optionOf(box, item);
    if (!option || option.disabled) return;
    if (box.multiple) option.selected = !option.selected;
    else box.select.value = option.value;
  }
  emit(box);
  if (box.multiple) {
    box.query = '';
    box.input.value = '';
    if (!box.built) build(box);
    renderValue(box);
    filter(box);
    place(box);
    const next = item === box.create || !item.isConnected ? items(box)[0] : item;
    setActive(box, next ?? null);
  } else {
    close(box);
  }
}

function removeOption(box: Box, option: HTMLOptionElement): void {
  option.selected = false;
  emit(box);
  renderValue(box);
  if (openBox === box) place(box);
}

function move(box: Box, step: number): void {
  const list = items(box);
  if (!list.length) return;
  const i = box.active ? list.indexOf(box.active) : -1;
  setActive(box, list[(i + step + list.length) % list.length]);
}

// ---------------------------------------------------------------- enhance

function enhance(select: HTMLSelectElement): void {
  const existing = boxes.get(select);
  if (existing) {
    existing.built = false;
    renderValue(existing);
    return;
  }
  const multiple = select.multiple;
  const tags = select.dataset.akCombobox === 'tags';
  const root = el('div', `ak-combobox${multiple ? ' ak-combobox--multiple' : ''}`);
  const wrapper = select.parentElement?.classList.contains('ak-select') ? select.parentElement : null;
  (wrapper ?? select).before(root);
  wrapper?.remove();

  const control = el('div', 'ak-combobox__control');
  const listId = `ak-combobox-${++uid}`;
  const input = el('input', 'ak-combobox__input', {
    type: 'text',
    role: 'combobox',
    'aria-autocomplete': 'list',
    'aria-expanded': 'false',
    'aria-controls': listId,
    autocomplete: 'off',
    spellcheck: 'false'
  });
  if (select.id) {
    input.id = select.id;
    select.removeAttribute('id');
  }
  for (const name of ['aria-describedby', 'aria-invalid', 'aria-label', 'aria-labelledby', 'required']) {
    const value = select.getAttribute(name);
    if (value !== null) input.setAttribute(name === 'required' ? 'aria-required' : name, name === 'required' ? 'true' : value);
  }
  const placeholder = select.dataset.placeholder;
  if (placeholder) input.placeholder = placeholder;
  input.disabled = select.disabled;
  const chevron = el('span', 'ak-combobox__chevron', { 'aria-hidden': 'true' });
  control.append(input, chevron);

  const list = el('div', 'ak-combobox__list', { id: listId, role: 'listbox', popover: 'manual' });
  if (multiple) list.setAttribute('aria-multiselectable', 'true');

  select.tabIndex = -1;
  select.setAttribute('aria-hidden', 'true');
  root.append(select, control, list);
  root.classList.toggle('is-disabled', select.disabled);

  const box: Box = { select, root, control, input, list, empty: list, create: null, tags, multiple, built: false, query: '', active: null };
  boxes.set(select, box);
  renderValue(box);
}

/** Re-reads options and value after the select was changed from code. */
export function refreshCombobox(select: HTMLSelectElement): void {
  const box = boxes.get(select);
  if (!box) return;
  box.built = false;
  box.input.disabled = select.disabled;
  box.root.classList.toggle('is-disabled', select.disabled);
  if (openBox === box) close(box);
  else renderValue(box);
}

export function comboboxes(root: ParentNode = document): void {
  root.querySelectorAll<HTMLSelectElement>('select[data-ak-combobox]').forEach(enhance);
  if (bound) return;
  bound = true;

  document.addEventListener('input', (event) => {
    const input = event.target;
    if (!(input instanceof HTMLInputElement) || !input.classList.contains('ak-combobox__input')) return;
    const box = boxOf(input);
    if (!box) return;
    box.query = input.value;
    if (openBox !== box) open(box);
    filter(box);
    setActive(box, items(box)[0] ?? null);
  });

  document.addEventListener('keydown', (event) => {
    const input = event.target;
    if (!(input instanceof HTMLInputElement) || !input.classList.contains('ak-combobox__input')) return;
    const box = boxOf(input);
    if (!box) return;
    const isOpen = openBox === box;
    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowUp':
        event.preventDefault();
        if (event.altKey) {
          if (event.key === 'ArrowDown') open(box);
          else close(box);
        } else if (!isOpen) open(box);
        else move(box, event.key === 'ArrowDown' ? 1 : -1);
        break;
      case 'Enter':
        if (!isOpen) return;
        event.preventDefault();
        if (box.active) choose(box, box.active);
        break;
      case 'Escape':
        if (!isOpen && !box.query) return;
        event.preventDefault(); // don't close the dialog around it
        close(box);
        break;
      case 'Tab':
        if (isOpen) close(box);
        break;
      case 'Backspace':
        if (box.multiple && !input.value && !box.select.disabled) {
          const last = [...box.select.selectedOptions].pop();
          if (last) removeOption(box, last);
        }
        break;
      case ',':
        if (box.tags && box.query.trim()) {
          event.preventDefault();
          if (!isOpen) open(box);
          if (box.create && !box.create.hidden) choose(box, box.create);
          else if (box.active) choose(box, box.active);
        }
        break;
    }
  });

  // keep focus in the input while clicking the list or a chip
  document.addEventListener('mousedown', (event) => {
    const target = event.target as Element | null;
    if (target?.closest?.('.ak-combobox__list, .ak-combobox__chip-remove')) event.preventDefault();
    else if (target?.closest?.('.ak-combobox__control') && !target.classList.contains('ak-combobox__input')) {
      event.preventDefault();
    }
  });

  document.addEventListener('click', (event) => {
    const target = event.target as Element | null;
    const remove = target?.closest?.<HTMLElement>('.ak-combobox__chip-remove');
    if (remove) {
      const box = boxOf(remove);
      const option = box && optionOf(box, remove.closest('.ak-combobox__chip')!);
      if (box && option) removeOption(box, option);
      box?.input.focus();
      return;
    }
    const item = target?.closest?.<HTMLElement>('.ak-combobox__list [role="option"]');
    if (item && openBox && openBox.list.contains(item)) {
      if (item.getAttribute('aria-disabled') !== 'true') choose(openBox, item);
      return;
    }
    const control = target?.closest?.('.ak-combobox__control');
    const box = control && boxOf(control);
    if (box && !box.select.disabled) {
      box.input.focus();
      if (openBox === box && target !== box.input) close(box);
      else open(box);
    }
  });

  document.addEventListener('mousemove', (event) => {
    const item = (event.target as Element | null)?.closest?.<HTMLElement>('.ak-combobox__list [role="option"]');
    if (item && openBox && openBox.active !== item && item.getAttribute('aria-disabled') !== 'true') setActive(openBox, item);
  });

  // single: the input shows the chosen label — select it so typing starts a new search
  document.addEventListener('focusin', (event) => {
    const input = event.target;
    if (!(input instanceof HTMLInputElement) || !input.classList.contains('ak-combobox__input')) return;
    const box = boxOf(input);
    if (box && !box.multiple && !box.query) input.select();
  });

  document.addEventListener('focusout', (event) => {
    const box = boxOf(event.target);
    if (!box || openBox !== box) return;
    const next = event.relatedTarget as Node | null;
    if (next && box.root.contains(next)) return;
    close(box);
  });

  // the select changed from code (or by form reset): redraw
  document.addEventListener('change', (event) => {
    const select = event.target;
    if (!syncing && select instanceof HTMLSelectElement && boxes.has(select)) refreshCombobox(select);
  });
  document.addEventListener('reset', (event) => {
    const form = event.target as HTMLFormElement;
    setTimeout(() => form.querySelectorAll<HTMLSelectElement>('select[data-ak-combobox]').forEach(refreshCombobox));
  });
}
