// Tiny DOM helpers for stories (not part of the package).
export const h = (html: string): HTMLElement => {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild as HTMLElement;
};
export const css = (name: string): string => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
