const BOUND = 'akBound';

/**
 * `<div class="ak-alert"><button data-ak-dismiss>…</button></div>` —
 * removes the closest `[data-ak-dismissible]` (or `.ak-alert`) when the trigger is clicked.
 */
export function dismissible(root: ParentNode = document): void {
  root.querySelectorAll<HTMLElement>('[data-ak-dismiss]').forEach((trigger) => {
    if (trigger.dataset[BOUND]) return;
    trigger.dataset[BOUND] = '1';
    trigger.addEventListener('click', () => {
      trigger.closest('[data-ak-dismissible], .ak-alert')?.remove();
    });
  });
}
