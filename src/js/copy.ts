// Copy to the clipboard with a toast.
//
//   <button type="button" class="ak-badge ak-badge--code ak-badge--copy" data-ak-copy="@block[slider=7]">…</button>
//       copies the attribute's text;
//   <input class="ak-input" id="embed" value="@block[slider=7]" readonly>
//   <button type="button" class="ak-btn ak-btn--icon" data-ak-copy-from="embed" aria-label="Копировать">…</button>
//       copies the value of a field (or the text of any other element) by id.
//
// data-ak-copy-message="Код скопирован" replaces the default toast «Скопировано: <text>».
// Without the Clipboard API (http, an old browser, a denied permission) it copies through a hidden
// textarea; if that fails too it selects the source field, or shows a warning toast.

import { toast } from './toast';

let bound = false;

function copyFallback(text: string): boolean {
  const area = document.createElement('textarea');
  area.value = text;
  area.setAttribute('readonly', '');
  area.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none;';
  document.body.append(area);
  area.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  area.remove();
  return ok;
}

/** Writes text to the clipboard; resolves false when neither the Clipboard API nor the fallback worked. */
export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return copyFallback(text);
  }
}

function sourceOf(trigger: HTMLElement): { text: string | undefined; field: HTMLInputElement | HTMLTextAreaElement | null } {
  const id = trigger.dataset.akCopyFrom;
  if (id === undefined) return { text: trigger.dataset.akCopy, field: null };
  const el = document.getElementById(id);
  if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) return { text: el.value, field: el };
  return { text: el?.textContent?.trim() ?? undefined, field: null };
}

/** Binds the delegated click handler for [data-ak-copy] / [data-ak-copy-from] once. */
export function copies(): void {
  if (bound) return;
  bound = true;
  document.addEventListener('click', async (event) => {
    const trigger = (event.target as Element | null)?.closest?.<HTMLElement>('[data-ak-copy], [data-ak-copy-from]');
    if (!trigger) return;
    const { text, field } = sourceOf(trigger);
    if (text === undefined) return;
    event.preventDefault();
    if (await copyText(text)) {
      toast(trigger.dataset.akCopyMessage || `Скопировано: ${text}`, { tone: 'positive', duration: 2000 });
    } else if (field) {
      field.focus();
      field.select();
    } else {
      toast('Не удалось скопировать — выделите текст вручную', { tone: 'warning' });
    }
  });
}
