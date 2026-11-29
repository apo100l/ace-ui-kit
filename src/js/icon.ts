const SVG_NS = 'http://www.w3.org/2000/svg';

let spriteUrl = '';

/**
 * Where the icon sprite is served from (the host copies `@apo100l/ace-ui-kit/icons.svg`
 * to its public folder, or imports it with `?url` in Vite). Call once at startup.
 */
export function setIconSprite(url: string): void {
  spriteUrl = url;
}

export interface IconOptions {
  size?: 'sm' | 'lg';
  /** Accessible name. Without it the icon is decorative (aria-hidden). */
  label?: string;
  className?: string;
}

/** Creates `<svg class="ak-icon"><use href="sprite#name"/></svg>`. Names: src/icons/icons.json. */
export function icon(name: string, { size, label, className }: IconOptions = {}): SVGSVGElement {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('class', ['ak-icon', size && `ak-icon--${size}`, className].filter(Boolean).join(' '));
  if (label) {
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', label);
  } else {
    svg.setAttribute('aria-hidden', 'true');
  }
  svg.setAttribute('focusable', 'false');
  const use = document.createElementNS(SVG_NS, 'use');
  use.setAttribute('href', `${spriteUrl}#${name}`);
  svg.append(use);
  return svg;
}
