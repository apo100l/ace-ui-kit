// .ak-file — a native <input type="file"> as a drop zone:
//   <label class="ak-file">
//     <input type="file" accept=".pdf,.docx" multiple aria-describedby="doc-hint">
//     <span class="ak-file__prompt">Перетащите файлы или <u>выберите</u></span>
//     <span class="ak-file__list" aria-live="polite"></span>
//   </label>
//   <p class="ak-hint" id="doc-hint">PDF или DOCX, до 10 МБ</p>
// The input stays the real control (keyboard, forms, validation). The kit adds the drag-over state and
// lists the chosen files with their sizes; data-max-size (bytes) marks files over the limit.

let bound = false;

const formatSize = (bytes: number): string =>
  bytes < 1024 ? `${bytes} Б` : bytes < 1048576 ? `${(bytes / 1024).toFixed(0)} КБ` : `${(bytes / 1048576).toFixed(1).replace('.', ',')} МБ`;

function render(zone: HTMLElement, input: HTMLInputElement): void {
  const list = zone.querySelector<HTMLElement>('.ak-file__list');
  if (!list) return;
  const max = Number(input.dataset.maxSize) || Infinity;
  list.replaceChildren(
    ...[...(input.files ?? [])].map((file) => {
      const item = document.createElement('span');
      item.className = 'ak-file__item';
      const tooBig = file.size > max;
      item.toggleAttribute('data-invalid', tooBig);
      item.textContent = `${file.name} · ${formatSize(file.size)}${tooBig ? ' — больше допустимого' : ''}`;
      return item;
    })
  );
  const invalid = [...(input.files ?? [])].some((f) => f.size > max);
  input.setCustomValidity(invalid ? 'Файл больше допустимого размера' : '');
  zone.toggleAttribute('data-has-files', Boolean(input.files?.length));
}

export function files(): void {
  if (bound) return;
  bound = true;

  document.addEventListener('change', (e) => {
    const input = e.target;
    if (!(input instanceof HTMLInputElement) || input.type !== 'file') return;
    const zone = input.closest<HTMLElement>('.ak-file');
    if (zone) render(zone, input);
  });

  const zoneOf = (e: Event) => (e.target as Element | null)?.closest?.<HTMLElement>('.ak-file') ?? null;
  document.addEventListener('dragover', (e) => {
    const zone = zoneOf(e);
    if (!zone) return;
    e.preventDefault();
    zone.setAttribute('data-dragover', '');
  });
  document.addEventListener('dragleave', (e) => {
    const zone = zoneOf(e);
    if (zone && !zone.contains((e as DragEvent).relatedTarget as Node | null)) zone.removeAttribute('data-dragover');
  });
  document.addEventListener('drop', (e) => {
    const zone = zoneOf(e);
    if (!zone) return;
    e.preventDefault();
    zone.removeAttribute('data-dragover');
    const input = zone.querySelector<HTMLInputElement>('input[type="file"]');
    const dropped = (e as DragEvent).dataTransfer?.files;
    if (!input || !dropped?.length || input.disabled) return;
    const dt = new DataTransfer();
    [...dropped].slice(0, input.multiple ? undefined : 1).forEach((f) => dt.items.add(f));
    input.files = dt.files;
    input.dispatchEvent(new Event('change', { bubbles: true }));
  });
}
