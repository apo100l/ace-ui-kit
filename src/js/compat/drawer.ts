// Ace sidebar as a drawer on narrow screens (under md, 992px). The kit's own shell (.ak-app) has its
// drawer in js/sidebar.ts; this one is for legacy markup:
//   <button type="button" class="menu-toggler" data-ak-sidebar-toggle aria-controls="sidebar"
//           aria-expanded="false" aria-label="Меню">…</button>
//   <… id="sidebar" class="sidebar">…</…>
// Opening adds .display to the sidebar (Ace's own class) and [data-ak-sidebar-open] to <html> (backdrop,
// page scroll lock in compat.css), moves focus into the drawer. Escape, a click outside the drawer, or
// widening the window past md closes it; Escape returns focus to the toggle.

const NARROW = '(max-width: 991.98px)';
const TOGGLE = '.menu-toggler, [data-ak-sidebar-toggle]';

let bound = false;

function findSidebar(toggle: Element | null): HTMLElement | null {
  const id = toggle?.getAttribute('aria-controls');
  return (id && document.getElementById(id)) || document.querySelector<HTMLElement>('#sidebar, .sidebar');
}

function setOpen(sidebar: HTMLElement, open: boolean, { focus = true } = {}): void {
  sidebar.classList.toggle('display', open);
  document.documentElement.toggleAttribute('data-ak-sidebar-open', open);
  document.querySelectorAll(TOGGLE).forEach((t) => {
    if (!t.closest('.ak-app')) t.setAttribute('aria-expanded', String(open));
  });
  if (open && focus) {
    sidebar.querySelector<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')?.focus({ preventScroll: true });
  }
}

/** Binds the legacy sidebar drawer. Idempotent; does nothing inside the kit's .ak-app shell. */
export function bindDrawer(): void {
  if (bound) return;
  bound = true;

  document.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target || target.closest('.ak-app')) return;
    const toggle = target.closest(TOGGLE);
    if (toggle) {
      event.preventDefault();
      const sidebar = findSidebar(toggle);
      if (sidebar) setOpen(sidebar, !sidebar.classList.contains('display'));
      return;
    }
    if (!document.documentElement.hasAttribute('data-ak-sidebar-open')) return;
    const sidebar = findSidebar(null);
    // a click outside the drawer (the backdrop) closes it; links inside navigate as usual
    if (sidebar && !sidebar.contains(target)) setOpen(sidebar, false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !document.documentElement.hasAttribute('data-ak-sidebar-open')) return;
    const sidebar = findSidebar(null);
    if (!sidebar) return;
    setOpen(sidebar, false);
    document.querySelector<HTMLElement>(TOGGLE)?.focus();
  });

  window.matchMedia(NARROW).addEventListener('change', (event) => {
    const sidebar = findSidebar(null);
    if (!event.matches && sidebar?.classList.contains('display')) setOpen(sidebar, false, { focus: false });
  });
}
