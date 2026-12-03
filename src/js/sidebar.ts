// Narrow screens: [data-ak-sidebar-toggle] opens/closes the sidebar drawer (.ak-app[data-sidebar-open]).
// Opening moves focus into the drawer; Escape, a click outside it (the backdrop) or widening the window
// past md closes it, Escape returns focus to the toggle. The toggle carries aria-expanded.

const NARROW = '(max-width: 991.98px)';

let bound = false;

function setOpen(app: HTMLElement, open: boolean): void {
  app.toggleAttribute('data-sidebar-open', open);
  app.querySelectorAll('[data-ak-sidebar-toggle]').forEach((t) => t.setAttribute('aria-expanded', String(open)));
  if (open) {
    app
      .querySelector<HTMLElement>('.ak-sidebar')
      ?.querySelector<HTMLElement>('a[href], button:not([disabled]), summary, [tabindex]:not([tabindex="-1"])')
      ?.focus({ preventScroll: true });
  }
}

export function sidebar(): void {
  if (bound) return;
  bound = true;

  document.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target : null;
    const toggle = target?.closest('[data-ak-sidebar-toggle]');
    const app = target?.closest<HTMLElement>('.ak-app');
    if (!app) return;
    if (toggle) {
      setOpen(app, !app.hasAttribute('data-sidebar-open'));
      return;
    }
    if (app.hasAttribute('data-sidebar-open') && !target?.closest('.ak-sidebar')) setOpen(app, false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    const app = document.querySelector<HTMLElement>('.ak-app[data-sidebar-open]');
    if (!app) return;
    setOpen(app, false);
    app.querySelector<HTMLElement>('[data-ak-sidebar-toggle]')?.focus();
  });

  window.matchMedia(NARROW).addEventListener('change', (event) => {
    if (event.matches) return;
    document.querySelectorAll<HTMLElement>('.ak-app[data-sidebar-open]').forEach((app) => setOpen(app, false));
  });
}
