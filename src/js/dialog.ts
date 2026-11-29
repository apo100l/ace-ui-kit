// Native <dialog> wiring. The platform gives focus trap, Escape and focus return; the kit adds:
//   [data-ak-dialog-open="id"]  opens #id as a modal
//   [data-ak-dialog-close]      closes the closest dialog (form[method=dialog] buttons work natively)
//   click on the backdrop       closes, unless the dialog has data-ak-static
// The page under an open dialog stops scrolling (html.ak-dialog-open).

let bound = false;

export function openDialog(dialog: HTMLDialogElement): void {
  if (dialog.open) return;
  dialog.showModal();
  document.documentElement.classList.add('ak-dialog-open');
}

export function closeDialog(dialog: HTMLDialogElement, returnValue?: string): void {
  if (dialog.open) dialog.close(returnValue);
}

function syncScrollLock(): void {
  const anyOpen = document.querySelector('dialog.ak-dialog[open]');
  document.documentElement.classList.toggle('ak-dialog-open', Boolean(anyOpen));
}

export function dialogs(): void {
  if (bound) return;
  bound = true;

  document.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;

    const opener = target.closest<HTMLElement>('[data-ak-dialog-open]');
    if (opener) {
      const dialog = document.getElementById(opener.dataset.akDialogOpen ?? '');
      if (dialog instanceof HTMLDialogElement) {
        event.preventDefault();
        openDialog(dialog);
      }
      return;
    }

    const closer = target.closest<HTMLElement>('[data-ak-dialog-close]');
    if (closer) {
      const dialog = closer.closest('dialog');
      if (dialog) closeDialog(dialog, closer.dataset.akDialogClose || undefined);
      return;
    }

    // a click whose target is the <dialog> itself landed on the backdrop (content sits in children)
    if (target instanceof HTMLDialogElement && target.open && target.classList.contains('ak-dialog') && !target.hasAttribute('data-ak-static')) {
      const r = target.getBoundingClientRect();
      const { clientX: x, clientY: y } = event as MouseEvent;
      if (x < r.left || x > r.right || y < r.top || y > r.bottom) closeDialog(target, 'cancel');
    }
  });

  // 'close' doesn't bubble: capture it to release the scroll lock
  document.addEventListener('close', syncScrollLock, true);
}
