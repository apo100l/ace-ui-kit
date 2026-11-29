// WAI-ARIA tabs: [role=tablist] > [role=tab][aria-controls] + [role=tabpanel]. Click, ←/→, Home/End.
// Automatic activation (focus selects), roving tabindex. Emits `ak:tab-change` on the tablist.

let bound = false;

function tabsOf(list: Element): HTMLElement[] {
  return [...list.querySelectorAll<HTMLElement>(':scope > [role="tab"]')];
}

export function selectTab(tab: HTMLElement, focus = false): void {
  const list = tab.closest('[role="tablist"]');
  if (!list || tab.getAttribute('aria-disabled') === 'true') return;
  for (const t of tabsOf(list)) {
    const selected = t === tab;
    t.setAttribute('aria-selected', String(selected));
    t.tabIndex = selected ? 0 : -1;
    const panel = document.getElementById(t.getAttribute('aria-controls') ?? '');
    if (panel) {
      panel.hidden = !selected;
      if (!panel.hasAttribute('tabindex')) panel.tabIndex = 0;
    }
  }
  if (focus) tab.focus();
  list.dispatchEvent(new CustomEvent('ak:tab-change', { bubbles: true, detail: { tab } }));
}

/** Sets roving tabindex on tab lists inside root; binds the delegated handlers once. */
export function tabs(root: ParentNode = document): void {
  root.querySelectorAll('[role="tablist"]').forEach((list) => {
    const all = tabsOf(list);
    const current = all.find((t) => t.getAttribute('aria-selected') === 'true') ?? all[0];
    all.forEach((t) => (t.tabIndex = t === current ? 0 : -1));
  });
  if (bound) return;
  bound = true;

  document.addEventListener('click', (event) => {
    const tab = (event.target as Element | null)?.closest?.<HTMLElement>('[role="tablist"] > [role="tab"]');
    if (tab) selectTab(tab);
  });

  document.addEventListener('keydown', (event) => {
    const tab = (event.target as Element | null)?.closest?.<HTMLElement>('[role="tablist"] > [role="tab"]');
    if (!tab) return;
    const all = tabsOf(tab.parentElement!).filter((t) => t.getAttribute('aria-disabled') !== 'true');
    const i = all.indexOf(tab);
    let next: HTMLElement | undefined;
    if (event.key === 'ArrowRight') next = all[(i + 1) % all.length];
    else if (event.key === 'ArrowLeft') next = all[(i - 1 + all.length) % all.length];
    else if (event.key === 'Home') next = all[0];
    else if (event.key === 'End') next = all[all.length - 1];
    if (next) {
      event.preventDefault();
      selectTab(next, true);
    }
  });
}
