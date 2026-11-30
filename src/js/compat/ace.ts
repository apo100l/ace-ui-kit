// Ace layout behaviours (opt-in): sidebar collapse, nav-list submenus, the numeric spinner.
// Hosts whose own scripts already do this (smart-ek's public_html/js/admin/app.js) leave it off,
// otherwise every click would toggle twice. Ported from apo100l.cms (develop: src/admin/index.ts,
// form-widgets.ts) without jQuery.

let bound = false;

const numberFrom = (value: string | undefined | null, fallback: number): number => {
  const parsed = Number(value);
  return value !== undefined && value !== null && value !== '' && Number.isFinite(parsed) ? parsed : fallback;
};

function initSpinner(container: HTMLElement): void {
  if (container.dataset.akBound) return;
  const input = container.querySelector<HTMLInputElement>('input');
  if (!input) return;
  container.dataset.akBound = '1';

  const min = numberFrom(input.dataset.min ?? input.min, Number.NEGATIVE_INFINITY);
  const max = numberFrom(input.dataset.max ?? input.max, Number.POSITIVE_INFINITY);
  const step = numberFrom(input.dataset.step ?? input.step, 1);
  if (input.value === '') input.value = String(numberFrom(input.dataset.value, 0));
  input.inputMode = 'numeric';

  const change = (direction: number): void => {
    const next = Math.min(max, Math.max(min, numberFrom(input.value, 0) + direction * step));
    input.value = String(next);
    input.dispatchEvent(new Event('change', { bubbles: true }));
  };
  container.querySelector('.spinner-down')?.addEventListener('click', (e) => (e.preventDefault(), change(-1)));
  container.querySelector('.spinner-up')?.addEventListener('click', (e) => (e.preventDefault(), change(1)));
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault();
      change(e.key === 'ArrowUp' ? 1 : -1);
    }
  });
}

/** Wires Ace layout behaviours. Idempotent; call again with a root after injecting HTML (spinners). */
export function bindAce(root: ParentNode = document): void {
  root.querySelectorAll<HTMLElement>('.ace-spinner').forEach(initSpinner);
  if (bound) return;
  bound = true;
  // tells compat.css that submenus follow the .open class (legacy Ace scripts slide them instead)
  document.documentElement.setAttribute('data-ak-ace-nav', '');

  // open the group that contains the current page
  document.querySelectorAll<HTMLElement>('.nav-list > li').forEach((item) => {
    if (item.querySelector('.submenu > li.active')) item.classList.add('active', 'open');
  });
  document.querySelectorAll<HTMLElement>('.nav-list > li > .dropdown-toggle').forEach((toggle) => {
    toggle.setAttribute('aria-expanded', String(Boolean(toggle.parentElement?.classList.contains('open'))));
  });

  document.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;

    const group = target.closest<HTMLElement>('.nav-list > li > .dropdown-toggle');
    if (group) {
      event.preventDefault();
      const open = group.parentElement?.classList.toggle('open') ?? false;
      group.setAttribute('aria-expanded', String(open));
      return;
    }

    const collapse = target.closest('.sidebar-collapse');
    if (collapse) {
      document.querySelector('#sidebar, .sidebar')?.classList.toggle('menu-min');
    }
  });
}
