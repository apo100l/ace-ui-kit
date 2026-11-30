// Light / dark mode, remembered in a cookie so the server can render <html data-ak-mode="dark"> on the
// next request (no flash of the light theme).
//
//   <button type="button" data-ak-mode-toggle aria-label="Тёмная тема">
//     <svg class="ak-icon" data-ak-mode-icon="light">…moon…</svg>   shown in light mode
//     <svg class="ak-icon" data-ak-mode-icon="dark">…sun…</svg>     shown in dark mode
//   </button>
//
// data-ak-mode-toggle="cookie-name" overrides the cookie name (default "ak-mode").
// Server side: read the cookie (plain value "dark" | "light") and print data-ak-mode on <html>.
// Without a server, init() applies the cookie itself on load.

export type Mode = 'light' | 'dark';

const DEFAULT_COOKIE = 'ak-mode';
let bound = false;

function readCookie(name: string): string | null {
  const match = document.cookie.match(new RegExp(`(?:^|; )${name.replace(/[.$?*|{}()[\]\\/+^]/g, '\\$&')}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

export function getMode(): Mode {
  const root = document.documentElement;
  return root.dataset.akMode === 'dark' || root.dataset.akTheme === 'dark' ? 'dark' : 'light';
}

/** Applies the mode to <html>, stores it in the cookie and syncs every toggle's pressed state. */
export function setMode(mode: Mode, cookie = DEFAULT_COOKIE): void {
  const root = document.documentElement;
  if (mode === 'dark') root.dataset.akMode = 'dark';
  else delete root.dataset.akMode;
  if (root.dataset.akTheme === 'dark') delete root.dataset.akTheme; // legacy alias
  const secure = location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${cookie}=${mode}; path=/; max-age=31536000; SameSite=Lax${secure}`;
  syncToggles();
  root.dispatchEvent(new CustomEvent('ak:mode-change', { bubbles: true, detail: { mode } }));
}

function syncToggles(): void {
  const dark = getMode() === 'dark';
  document.querySelectorAll<HTMLElement>('[data-ak-mode-toggle]').forEach((t) => {
    t.setAttribute('aria-pressed', String(dark));
    const label = dark ? t.dataset.akLabelLight : t.dataset.akLabelDark;
    if (label) {
      t.setAttribute('aria-label', label);
      if (t.hasAttribute('title')) t.title = label;
    }
  });
}

/** Wires [data-ak-mode-toggle]; applies a stored cookie when the server didn't render the mode. */
export function modeToggle(): void {
  if (bound) {
    syncToggles();
    return;
  }
  bound = true;

  const firstToggle = document.querySelector<HTMLElement>('[data-ak-mode-toggle]');
  const cookie = firstToggle?.dataset.akModeToggle || DEFAULT_COOKIE;
  const root = document.documentElement;
  if (!root.dataset.akMode && readCookie(cookie) === 'dark') root.dataset.akMode = 'dark';
  syncToggles();

  document.addEventListener('click', (event) => {
    const toggle = (event.target as Element | null)?.closest?.<HTMLElement>('[data-ak-mode-toggle]');
    if (!toggle) return;
    event.preventDefault();
    setMode(getMode() === 'dark' ? 'light' : 'dark', toggle.dataset.akModeToggle || DEFAULT_COOKIE);
  });
}
