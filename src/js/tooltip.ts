// Tooltips for controls whose meaning isn't written on them (icon-only buttons):
//   <button class="ak-btn ak-btn--icon" aria-label="Копировать" data-ak-tooltip>…</button>
//   data-ak-tooltip="Текст" — or empty to reuse aria-label / title.
// One shared bubble, above the control (flips below near the top edge). Shown on hover after 500 ms
// and instantly on focus; once one is open, neighbours open instantly with no animation (skip delay).
// Hidden on leave, blur, Escape, scroll. The control gets aria-describedby while it is shown.
// A tooltip never holds the only copy of important information and never anything interactive.

const SHOW_DELAY = 500;
const SKIP_WINDOW = 400;

let bound = false;
let bubble: HTMLElement | null = null;
let current: HTMLElement | null = null;
let showTimer = 0;
let lastHidden = 0;

function getBubble(): HTMLElement {
  if (bubble?.isConnected) return bubble;
  bubble = document.createElement('div');
  bubble.className = 'ak-tooltip';
  bubble.id = 'ak-tooltip';
  bubble.setAttribute('role', 'tooltip');
  document.body.append(bubble);
  return bubble;
}

function textFor(el: HTMLElement): string {
  return (el.dataset.akTooltip || el.getAttribute('aria-label') || el.getAttribute('title') || '').trim();
}

function position(target: HTMLElement, tip: HTMLElement): void {
  const r = target.getBoundingClientRect();
  const t = tip.getBoundingClientRect();
  let top = r.top - t.height - 6;
  let side = 'top';
  if (top < 8) {
    top = r.bottom + 6;
    side = 'bottom';
  }
  const left = Math.max(8, Math.min(r.left + r.width / 2 - t.width / 2, window.innerWidth - t.width - 8));
  tip.style.top = `${Math.round(top)}px`;
  tip.style.left = `${Math.round(left)}px`;
  tip.dataset.side = side;
}

function show(target: HTMLElement, instant: boolean): void {
  const text = textFor(target);
  if (!text) return;
  const tip = getBubble();
  current = target;
  tip.textContent = text;
  tip.toggleAttribute('data-instant', instant);
  tip.setAttribute('data-open', '');
  position(target, tip);
  const described = target.getAttribute('aria-describedby') ?? '';
  if (!described.split(' ').includes(tip.id)) target.setAttribute('aria-describedby', `${described} ${tip.id}`.trim());
}

function hide(): void {
  clearTimeout(showTimer);
  showTimer = 0;
  if (!current) return;
  const described = (current.getAttribute('aria-describedby') ?? '').split(' ').filter((id) => id && id !== 'ak-tooltip');
  if (described.length) current.setAttribute('aria-describedby', described.join(' '));
  else current.removeAttribute('aria-describedby');
  current = null;
  bubble?.removeAttribute('data-open');
  lastHidden = Date.now();
}

function schedule(target: HTMLElement, viaFocus: boolean): void {
  if (current === target) return;
  clearTimeout(showTimer);
  const warm = Boolean(current) || Date.now() - lastHidden < SKIP_WINDOW;
  if (current) hide();
  if (viaFocus || warm) show(target, warm);
  else showTimer = window.setTimeout(() => show(target, false), SHOW_DELAY);
}

export function tooltips(): void {
  if (bound) return;
  bound = true;

  const find = (e: Event) => (e.target as Element | null)?.closest?.<HTMLElement>('[data-ak-tooltip]') ?? null;

  document.addEventListener('pointerover', (e) => {
    if ((e as PointerEvent).pointerType === 'touch') return;
    const el = find(e);
    if (el) schedule(el, false);
  });
  document.addEventListener('pointerout', (e) => {
    const el = find(e);
    if (el && !el.contains((e as PointerEvent).relatedTarget as Node | null)) hide();
  });
  document.addEventListener('focusin', (e) => {
    const el = find(e);
    if (el && el.matches(':focus-visible')) schedule(el, true);
  });
  document.addEventListener('focusout', (e) => {
    if (find(e)) hide();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && current) hide();
  });
  window.addEventListener('scroll', hide, { passive: true, capture: true });
  // hide when a click starts an action
  document.addEventListener('pointerdown', hide);
}
