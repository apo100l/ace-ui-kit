// Narrow screens: [data-ak-sidebar-toggle] opens/closes the sidebar drawer (.ak-app[data-sidebar-open]).
// Escape or a click outside closes it; the toggle carries aria-expanded.

let bound = false;

function setOpen(app: HTMLElement, open: boolean): void {
  app.toggleAttribute('data-sidebar-open', open);
  app.querySelectorAll('[data-ak-sidebar-toggle]').forEach((t) => t.setAttribute('aria-expanded', String(open)));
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
}
