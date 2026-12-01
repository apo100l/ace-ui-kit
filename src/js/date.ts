// Date field: a text input in the site's format plus the browser's own calendar.
//
//   <div class="ak-input-group">
//     <input class="ak-input" name="start" value="01.12.2026" data-ak-date inputmode="numeric">
//     <button type="button" class="ak-btn ak-btn--icon" data-ak-date-open aria-label="Выбрать дату">…</button>
//   </div>
//
// The text input is what the form posts (format from data-ak-date, default dd.mm.yyyy; tokens dd, mm,
// yyyy). The kit adds a hidden <input type="date"> next to it: the button (or Alt+↓ in the field)
// opens its native picker, the chosen date is written back as text with `input` + `change`.
// Typed dates are tidied on change: «1.2.26», «01022026» → «01.02.2026».

const DEFAULT_FORMAT = 'dd.mm.yyyy';
let bound = false;

interface Ymd {
  y: number;
  m: number;
  d: number;
}

const pad = (n: number, len = 2): string => String(n).padStart(len, '0');

function valid({ y, m, d }: Ymd): boolean {
  const date = new Date(y, m - 1, d);
  return y >= 1000 && date.getFullYear() === y && date.getMonth() === m - 1 && date.getDate() === d;
}

function order(format: string): Array<'d' | 'm' | 'y'> {
  return format
    .toLowerCase()
    .split(/[^dmy]+/)
    .filter(Boolean)
    .map((part) => part[0] as 'd' | 'm' | 'y');
}

export function formatDate(value: Ymd, format = DEFAULT_FORMAT): string {
  return format.replace(/yyyy|dd|mm/gi, (token) => {
    const t = token.toLowerCase();
    return t === 'yyyy' ? pad(value.y, 4) : t === 'mm' ? pad(value.m) : pad(value.d);
  });
}

/** Reads a typed date in the given format; also «1.2.26» and digits only («01022026»). */
export function parseDate(text: string, format = DEFAULT_FORMAT): Ymd | null {
  const keys = order(format);
  const clean = text.trim();
  if (!clean) return null;
  let parts = clean.split(/\D+/).filter(Boolean);
  if (parts.length === 1 && /^\d{8}$/.test(parts[0])) {
    const s = parts[0];
    const sizes = keys.map((k) => (k === 'y' ? 4 : 2));
    let at = 0;
    parts = sizes.map((size) => s.slice(at, (at += size)));
  }
  if (parts.length !== 3) return null;
  const v: Ymd = { y: 0, m: 0, d: 0 };
  keys.forEach((k, i) => (v[k] = Number(parts[i])));
  if (parts[keys.indexOf('y')].length <= 2) v.y += 2000;
  return valid(v) ? v : null;
}

const iso = (v: Ymd): string => `${pad(v.y, 4)}-${pad(v.m)}-${pad(v.d)}`;

function nativeOf(input: HTMLInputElement): HTMLInputElement | null {
  const next = input.nextElementSibling;
  return next instanceof HTMLInputElement && next.classList.contains('ak-date__native') ? next : null;
}

function enhance(input: HTMLInputElement): void {
  if (nativeOf(input)) return;
  const native = document.createElement('input');
  native.type = 'date';
  native.className = 'ak-date__native';
  native.tabIndex = -1;
  native.setAttribute('aria-hidden', 'true');
  input.after(native);
  (input.closest('.ak-input-group') ?? input.parentElement)?.classList.add('ak-date');
}

export function openDatePicker(input: HTMLInputElement): void {
  const native = nativeOf(input);
  if (!native || input.disabled || input.readOnly) return;
  const format = input.dataset.akDate || DEFAULT_FORMAT;
  const value = parseDate(input.value, format);
  native.value = value ? iso(value) : '';
  try {
    native.showPicker();
  } catch {
    input.focus();
  }
}

function write(input: HTMLInputElement, text: string): void {
  if (input.value === text) return;
  input.value = text;
  input.dispatchEvent(new Event('input', { bubbles: true }));
  input.dispatchEvent(new Event('change', { bubbles: true }));
}

export function dates(root: ParentNode = document): void {
  root.querySelectorAll<HTMLInputElement>('input[data-ak-date]').forEach(enhance);
  if (bound) return;
  bound = true;

  document.addEventListener('click', (event) => {
    const button = (event.target as Element | null)?.closest?.('[data-ak-date-open]');
    const input = button?.closest('.ak-date')?.querySelector<HTMLInputElement>('input[data-ak-date]');
    if (!input) return;
    event.preventDefault();
    openDatePicker(input);
  });

  document.addEventListener('keydown', (event) => {
    const input = event.target;
    if (input instanceof HTMLInputElement && input.matches('[data-ak-date]') && event.altKey && event.key === 'ArrowDown') {
      event.preventDefault();
      openDatePicker(input);
    }
  });

  document.addEventListener('change', (event) => {
    const target = event.target;
    if (!(target instanceof HTMLInputElement)) return;
    if (target.classList.contains('ak-date__native')) {
      const input = target.previousElementSibling;
      if (!(input instanceof HTMLInputElement)) return;
      const [y, m, d] = target.value.split('-').map(Number);
      write(input, target.value ? formatDate({ y, m, d }, input.dataset.akDate || DEFAULT_FORMAT) : '');
      input.focus();
    } else if (target.matches('[data-ak-date]')) {
      const format = target.dataset.akDate || DEFAULT_FORMAT;
      const value = parseDate(target.value, format);
      if (value) write(target, formatDate(value, format));
    }
  });
}
