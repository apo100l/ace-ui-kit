// Drop-in replacement for the parts of bootstrap.js (3.x) that legacy admins use, driven by the same
// markup contract: data-toggle="dropdown|modal|tab|pill", data-target / href, data-dismiss="modal|alert",
// and the classes .open / .in / .active / .modal-backdrop / body.modal-open.
// Ported from apo100l.cms (develop: @frontend/admin/src/admin/ui-controls.ts), plus focus handling,
// ARIA state and jQuery event/plugin shims so existing `$(el).on('shown.bs.modal')` and
// `$(el).modal('hide')` calls keep working without Bootstrap.

type JQueryLike = {
  (el: Element | Document): { trigger(event: unknown, data?: unknown): unknown };
  Event: new (type: string, props?: Record<string, unknown>) => { isDefaultPrevented(): boolean };
  fn: Record<string, unknown> & { modal?: unknown };
};

const jq = (): JQueryLike | undefined => (window as unknown as { jQuery?: JQueryLike }).jQuery;

/** True when real bootstrap.js is on the page — then the compat layer must not bind its own handlers. */
export const hasBootstrapJs = (): boolean => Boolean((jq()?.fn?.modal as { Constructor?: unknown } | undefined)?.Constructor);

/** Fires a Bootstrap-style event as a DOM CustomEvent (`ak:<name>`) and through jQuery when present. */
function emit(target: Element, name: string, relatedTarget: Element | null = null): boolean {
  const dom = new CustomEvent(`ak:${name.replace('.bs.', '-')}`, { bubbles: true, cancelable: true, detail: { relatedTarget } });
  let allowed = target.dispatchEvent(dom);
  const $ = jq();
  if ($) {
    const event = new $.Event(name, { relatedTarget });
    $(target).trigger(event);
    if (event.isDefaultPrevented()) allowed = false;
  }
  return allowed;
}

// ---------------------------------------------------------------- dropdown

const DROPDOWN = '[data-toggle="dropdown"]';

function closeDropdowns(except?: Element | null): void {
  document.querySelectorAll<HTMLElement>(DROPDOWN).forEach((toggle) => {
    const parent = toggle.parentElement;
    if (!parent || toggle === except || !parent.classList.contains('open')) return;
    parent.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    emit(parent, 'hidden.bs.dropdown', toggle);
  });
}

export function toggleDropdown(toggle: HTMLElement, force?: boolean): void {
  const parent = toggle.parentElement;
  if (!parent || toggle.matches('.disabled, :disabled')) return;
  const open = force ?? !parent.classList.contains('open');
  closeDropdowns(toggle);
  parent.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-haspopup', 'true');
  emit(parent, open ? 'shown.bs.dropdown' : 'hidden.bs.dropdown', toggle);
}

function menuItems(parent: Element): HTMLElement[] {
  return [...parent.querySelectorAll<HTMLElement>('.dropdown-menu li:not(.disabled) > a')];
}

// ---------------------------------------------------------------- modal

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

interface OpenModal {
  modal: HTMLElement;
  backdrop: HTMLElement;
  returnFocus: HTMLElement | null;
}
const openModals: OpenModal[] = [];

export function showModal(modal: HTMLElement, relatedTarget: HTMLElement | null = null): void {
  if (modal.classList.contains('in')) return;
  if (!emit(modal, 'show.bs.modal', relatedTarget)) return;

  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop in';
  document.body.append(backdrop);
  document.body.classList.add('modal-open');

  modal.style.removeProperty('display');
  modal.classList.add('in');
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-hidden', 'false');
  if (!modal.hasAttribute('tabindex')) modal.tabIndex = -1;

  upgradeTriggers(modal);
  openModals.push({ modal, backdrop, returnFocus: relatedTarget ?? (document.activeElement as HTMLElement | null) });
  (modal.querySelector<HTMLElement>('[autofocus]') ?? modal.querySelector<HTMLElement>(`.modal-content ${FOCUSABLE}`) ?? modal).focus();
  emit(modal, 'shown.bs.modal', relatedTarget);
}

export function hideModal(modal: HTMLElement): void {
  const index = openModals.findIndex((entry) => entry.modal === modal);
  if (index === -1 && !modal.classList.contains('in')) return;
  if (!emit(modal, 'hide.bs.modal')) return;

  modal.classList.remove('in');
  modal.style.display = 'none';
  modal.setAttribute('aria-hidden', 'true');
  const [entry] = index === -1 ? [] : openModals.splice(index, 1);
  entry?.backdrop.remove();
  if (openModals.length === 0) document.body.classList.remove('modal-open');
  entry?.returnFocus?.focus?.();
  emit(modal, 'hidden.bs.modal');
}

function modalTarget(toggle: HTMLElement): HTMLElement | null {
  const selector = toggle.dataset.target || toggle.getAttribute('href');
  if (!selector || selector === '#') return null;
  try {
    return document.querySelector<HTMLElement>(selector);
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------- tabs

export function showTab(toggle: HTMLElement): void {
  const target = modalTarget(toggle);
  const list = toggle.closest('.nav');
  if (!target || !list) return;
  const previous = list.querySelector<HTMLElement>('.active > [data-toggle]');
  if (!emit(toggle, 'show.bs.tab', previous)) return;

  list.querySelectorAll(':scope > .active').forEach((li) => li.classList.remove('active'));
  list.querySelectorAll('[data-toggle="tab"], [data-toggle="pill"]').forEach((a) => a.setAttribute('aria-selected', 'false'));
  toggle.parentElement?.classList.add('active');
  toggle.setAttribute('aria-selected', 'true');

  const content = target.parentElement;
  content?.querySelectorAll(':scope > .tab-pane.active').forEach((pane) => pane.classList.remove('active', 'in'));
  target.classList.add('active', 'in');
  emit(toggle, 'shown.bs.tab', previous);
}

// ---------------------------------------------------------------- keyboard access for <a> triggers

// Legacy markup uses <a data-toggle="modal"> without href: not focusable, not keyboard-operable.
const BARE_TRIGGER = 'a[data-toggle]:not([href]), a[data-dismiss]:not([href])';

export function upgradeTriggers(root: ParentNode = document): void {
  root.querySelectorAll<HTMLElement>(BARE_TRIGGER).forEach((a) => {
    if (!a.hasAttribute('tabindex')) a.tabIndex = 0;
    if (!a.hasAttribute('role')) a.setAttribute('role', 'button');
  });
}

// ---------------------------------------------------------------- wiring

let bound = false;

/** Binds the delegated handlers once per document. Returns false when bootstrap.js is present. */
export function bindBootstrap(): boolean {
  if (bound) return true;
  if (hasBootstrapJs()) {
    console.warn('[ace-ui-kit] bootstrap.js is loaded — compat handlers not bound. Remove bootstrap.js to use the kit.');
    return false;
  }
  bound = true;

  document.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;

    const dropdown = target.closest<HTMLElement>(DROPDOWN);
    if (dropdown) {
      event.preventDefault();
      toggleDropdown(dropdown);
      return;
    }
    if (!target.closest('.dropdown-menu form')) closeDropdowns();

    const modalToggle = target.closest<HTMLElement>('[data-toggle="modal"]');
    if (modalToggle) {
      event.preventDefault();
      const modal = modalTarget(modalToggle);
      if (modal) showModal(modal, modalToggle);
      return;
    }

    const dismissModal = target.closest<HTMLElement>('[data-dismiss="modal"]');
    if (dismissModal) {
      event.preventDefault();
      const modal = dismissModal.closest<HTMLElement>('.modal');
      if (modal) hideModal(modal);
      return;
    }

    // a click on the overlay outside the dialog closes it (unless data-backdrop="static")
    if (target instanceof HTMLElement && target.classList.contains('modal') && target.classList.contains('in') && target.dataset.backdrop !== 'static') {
      hideModal(target);
      return;
    }

    const tab = target.closest<HTMLElement>('[data-toggle="tab"], [data-toggle="pill"]');
    if (tab) {
      event.preventDefault();
      showTab(tab);
      return;
    }

    const dismissAlert = target.closest<HTMLElement>('[data-dismiss="alert"]');
    if (dismissAlert) {
      event.preventDefault();
      dismissAlert.closest('.alert')?.remove();
    }
  });

  upgradeTriggers();

  document.addEventListener('keydown', (event) => {
    // Enter / Space on an <a> trigger without href acts like a button
    if ((event.key === 'Enter' || event.key === ' ') && event.target instanceof HTMLElement && event.target.matches(BARE_TRIGGER)) {
      event.preventDefault();
      event.target.click();
      return;
    }
    if (event.key === 'Escape') {
      const top = openModals.at(-1);
      if (top && top.modal.dataset.keyboard !== 'false') {
        hideModal(top.modal);
        return;
      }
      const open = document.querySelector<HTMLElement>(`.open > ${DROPDOWN}`);
      if (open) {
        closeDropdowns();
        open.focus();
      }
      return;
    }
    // arrow keys move through an open dropdown menu
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      const parent = (event.target as Element | null)?.closest?.('.open');
      if (!parent) return;
      const items = menuItems(parent);
      if (!items.length) return;
      event.preventDefault();
      const current = items.indexOf(document.activeElement as HTMLElement);
      const next = event.key === 'ArrowDown' ? (current + 1) % items.length : (current - 1 + items.length) % items.length;
      items[next].focus();
    }
  });

  installJQueryShims();
  return true;
}

/** `$(el).modal('show'|'hide'|'toggle')`, `.dropdown('toggle')`, `.tab('show')` for legacy scripts. */
function installJQueryShims(): void {
  const $ = jq();
  if (!$) return;
  type Plugin = (this: ArrayLike<HTMLElement>, action?: unknown) => unknown;
  const each = (fn: (el: HTMLElement) => void): Plugin =>
    function (this: ArrayLike<HTMLElement>) {
      Array.prototype.forEach.call(this, fn);
      return this;
    };
  if (!$.fn.modal) {
    $.fn.modal = function (this: ArrayLike<HTMLElement>, action: unknown = 'show') {
      Array.prototype.forEach.call(this, (el: HTMLElement) => {
        if (action === 'hide') hideModal(el);
        else if (action === 'toggle') (el.classList.contains('in') ? hideModal : showModal)(el);
        else showModal(el);
      });
      return this;
    } as Plugin;
  }
  if (!$.fn.dropdown) $.fn.dropdown = each((el) => toggleDropdown(el));
  if (!$.fn.tab) $.fn.tab = each((el) => showTab(el));
}
