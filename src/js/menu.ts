// Menus on the Popover API: <button popovertarget="m"> + <div class="ak-menu" id="m" popover role="menu">.
// The platform handles open/close, light dismiss, Escape and focus return. The kit adds:
//   - the trigger's aria-expanded;
//   - focus on the first item when the menu opens, arrow keys / Home / End between items;
//   - placement under the trigger where CSS anchor positioning is not supported.

let bound = false;

const ITEMS = '.ak-menu__item:not(:disabled):not([aria-disabled="true"])';
const supportsAnchor = typeof CSS !== 'undefined' && CSS.supports?.('position-area', 'block-end');

function triggerOf(menu: HTMLElement): HTMLElement | null {
  return menu.id ? document.querySelector<HTMLElement>(`[popovertarget="${CSS.escape(menu.id)}"]`) : null;
}

function place(menu: HTMLElement, trigger: HTMLElement): void {
  const r = trigger.getBoundingClientRect();
  const m = menu.getBoundingClientRect();
  const alignEnd = menu.classList.contains('ak-menu--end');
  let left = alignEnd ? r.right - m.width : r.left;
  left = Math.max(8, Math.min(left, window.innerWidth - m.width - 8));
  let top = r.bottom + 4;
  if (top + m.height > window.innerHeight - 8 && r.top - m.height - 4 > 8) top = r.top - m.height - 4;
  menu.style.position = 'fixed';
  menu.style.left = `${Math.round(left)}px`;
  menu.style.top = `${Math.round(top)}px`;
  menu.style.margin = '0';
}

export function menus(): void {
  if (bound) return;
  bound = true;

  // 'toggle' doesn't bubble: capture it
  document.addEventListener(
    'toggle',
    (event) => {
      const menu = event.target;
      if (!(menu instanceof HTMLElement) || !menu.classList.contains('ak-menu')) return;
      const open = (event as ToggleEvent).newState === 'open';
      const trigger = triggerOf(menu);
      trigger?.setAttribute('aria-expanded', String(open));
      if (!open) return;
      if (trigger && !supportsAnchor) place(menu, trigger);
      menu.querySelector<HTMLElement>(ITEMS)?.focus();
    },
    true
  );

  document.addEventListener('keydown', (event) => {
    const menu = (event.target as Element | null)?.closest?.<HTMLElement>('.ak-menu:popover-open');
    if (!menu) return;
    const items = [...menu.querySelectorAll<HTMLElement>(ITEMS)];
    if (!items.length) return;
    const i = items.indexOf(document.activeElement as HTMLElement);
    let next = -1;
    if (event.key === 'ArrowDown') next = (i + 1) % items.length;
    else if (event.key === 'ArrowUp') next = (i - 1 + items.length) % items.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = items.length - 1;
    else if (event.key === 'Tab') menu.hidePopover();
    if (next >= 0) {
      event.preventDefault();
      items[next].focus();
    }
  });

  // choosing an item closes the menu (links navigate anyway; buttons run their action)
  document.addEventListener('click', (event) => {
    const item = (event.target as Element | null)?.closest?.<HTMLElement>(ITEMS);
    item?.closest<HTMLElement>('.ak-menu:popover-open')?.hidePopover();
  });
}
