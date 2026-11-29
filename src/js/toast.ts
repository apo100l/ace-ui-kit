// Toasts — short confirmations of something the user just did ("Страница сохранена").
// Errors that need action stay inline (ak-alert) next to what failed; a toast is for the outcome.
//
//   toast('Страница сохранена')
//   toast('Не удалось отправить', { tone: 'negative', action: { label: 'Повторить', onClick } })
//
// Server flash messages: render <template data-ak-toast="positive">Вход выполнен</template> (or any
// element with data-ak-toast) and init() turns each into a toast once.
//
// Behaviour (Sonner principles): one region at the bottom right, newest at the bottom; enter and exit
// from the same side; timers pause while hovered/focused and while the tab is hidden; negative toasts
// stay until closed; CSS transitions (interruptible), no keyframes.

export type ToastTone = 'neutral' | 'positive' | 'negative' | 'warning' | 'info';

export interface ToastOptions {
  tone?: ToastTone;
  /** ms; 0 = until closed. Default 5000, negative 0. */
  duration?: number;
  action?: { label: string; onClick: () => void };
}

export interface ToastHandle {
  close(): void;
}

const MAX = 4;
let region: HTMLElement | null = null;

function getRegion(): HTMLElement {
  if (region?.isConnected) return region;
  region = document.createElement('section');
  region.className = 'ak-toaster';
  region.setAttribute('aria-label', 'Уведомления');
  document.body.append(region);
  return region;
}

export function toast(message: string, { tone = 'neutral', duration, action }: ToastOptions = {}): ToastHandle {
  const host = getRegion();
  const el = document.createElement('div');
  el.className = `ak-toast ak-toast--${tone}`;
  // errors interrupt; everything else waits for a pause in speech
  el.setAttribute('role', tone === 'negative' ? 'alert' : 'status');
  el.setAttribute('aria-live', tone === 'negative' ? 'assertive' : 'polite');

  const text = document.createElement('p');
  text.className = 'ak-toast__text';
  text.textContent = message;
  el.append(text);

  if (action) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'ak-toast__action';
    btn.textContent = action.label;
    btn.addEventListener('click', () => {
      action.onClick();
      close();
    });
    el.append(btn);
  }

  const x = document.createElement('button');
  x.type = 'button';
  x.className = 'ak-toast__close';
  x.setAttribute('aria-label', 'Закрыть');
  x.textContent = '×';
  x.addEventListener('click', () => close());
  el.append(x);

  host.append(el);
  // trim the oldest beyond the limit
  const all = host.querySelectorAll('.ak-toast:not([data-leaving])');
  if (all.length > MAX) (all[0] as HTMLElement & { _close?: () => void })._close?.();

  // enter on the next frame so the transition runs from the starting state
  requestAnimationFrame(() => requestAnimationFrame(() => el.setAttribute('data-shown', '')));

  const total = duration ?? (tone === 'negative' ? 0 : 5000);
  let remaining = total;
  let started = 0;
  let timer = 0;
  const pause = () => {
    if (!timer) return;
    clearTimeout(timer);
    timer = 0;
    remaining -= Date.now() - started;
  };
  const resume = () => {
    if (!total || timer || remaining <= 0 || document.hidden) return;
    started = Date.now();
    timer = window.setTimeout(close, remaining);
  };
  const onVisibility = () => (document.hidden ? pause() : resume());

  el.addEventListener('mouseenter', pause);
  el.addEventListener('mouseleave', resume);
  el.addEventListener('focusin', pause);
  el.addEventListener('focusout', resume);
  document.addEventListener('visibilitychange', onVisibility);
  resume();

  function close(): void {
    if (el.hasAttribute('data-leaving')) return;
    pause();
    document.removeEventListener('visibilitychange', onVisibility);
    el.setAttribute('data-leaving', '');
    el.removeAttribute('data-shown');
    const done = () => el.remove();
    el.addEventListener('transitionend', done, { once: true });
    window.setTimeout(done, 400); // reduced motion / no transition
  }
  (el as HTMLElement & { _close?: () => void })._close = close;
  return { close };
}

/** Turns server-rendered [data-ak-toast] elements (flash messages) into toasts, once each. */
export function toastsFromDom(root: ParentNode = document): void {
  root.querySelectorAll<HTMLElement>('[data-ak-toast]:not([data-ak-bound])').forEach((el) => {
    el.setAttribute('data-ak-bound', '');
    const text = (el instanceof HTMLTemplateElement ? el.content.textContent : el.textContent)?.trim();
    if (!text) return;
    const tone = (el.dataset.akToast || 'neutral') as ToastTone;
    const duration = el.dataset.akDuration ? Number(el.dataset.akDuration) : undefined;
    toast(text, { tone, duration });
    if (!(el instanceof HTMLTemplateElement)) el.hidden = true;
  });
}
