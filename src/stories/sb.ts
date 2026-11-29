// Tiny DOM helpers for stories (not part of the package).
import spriteUrl from '../icons/sprite.svg?url';

export const h = (html: string): HTMLElement => {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild as HTMLElement;
};
export const css = (name: string): string => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
/** Inline icon markup for HTML-string stories. */
export const ic = (name: string, extra = ''): string =>
  `<svg class="ak-icon${extra ? ' ' + extra : ''}" aria-hidden="true" focusable="false"><use href="${spriteUrl}#${name}"></use></svg>`;
