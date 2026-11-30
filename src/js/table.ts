// .ak-table-wrap--page-sticky gives up its horizontal scroll so the header can stick under the top bar.
// When the table is wider than the wrap (narrow window, long values), that would push it out of the
// page — so the wrap gets [data-overflow] and scrolls sideways again (the header then doesn't stick).

let observer: ResizeObserver | null = null;

function check(wrap: HTMLElement): void {
  const table = wrap.querySelector<HTMLElement>(':scope > table');
  if (!table) return;
  // compare with scrolling off, otherwise a wrap that already scrolls always "fits"
  wrap.removeAttribute('data-overflow');
  wrap.toggleAttribute('data-overflow', table.scrollWidth > wrap.clientWidth + 1);
}

/** Watches page-sticky table wraps inside `root`. Idempotent per wrap. */
export function stickyTables(root: ParentNode = document): void {
  if (typeof ResizeObserver === 'undefined') return;
  observer ??= new ResizeObserver((entries) => {
    entries.forEach((entry) => {
      const el = entry.target as HTMLElement;
      check(el.matches('.ak-table-wrap') ? el : (el.closest<HTMLElement>('.ak-table-wrap') ?? el));
    });
  });
  root.querySelectorAll<HTMLElement>('.ak-table-wrap--page-sticky').forEach((wrap) => {
    if (wrap.dataset.akObserved) return;
    wrap.dataset.akObserved = '1';
    observer?.observe(wrap);
    const table = wrap.querySelector(':scope > table');
    if (table) observer?.observe(table);
    check(wrap);
  });
}
