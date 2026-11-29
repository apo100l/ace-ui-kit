// .ak-stepper > [data-ak-step="-1"] + input[type=number] + [data-ak-step="1"]
// Steps by the input's step, clamps to min/max, fires `input` + `change`. Buttons at a bound get disabled.

let bound = false;

const num = (value: string, fallback: number): number => {
  const n = Number(value);
  return value !== '' && Number.isFinite(n) ? n : fallback;
};

function sync(stepper: Element): void {
  const input = stepper.querySelector<HTMLInputElement>('input');
  if (!input) return;
  const value = num(input.value, 0);
  stepper.querySelectorAll<HTMLButtonElement>('[data-ak-step]').forEach((btn) => {
    const dir = Number(btn.dataset.akStep);
    btn.disabled = input.disabled || (dir < 0 ? value <= num(input.min, -Infinity) : value >= num(input.max, Infinity));
  });
}

export function stepBy(input: HTMLInputElement, direction: number): void {
  const step = num(input.step, 1) || 1;
  const next = Math.min(num(input.max, Infinity), Math.max(num(input.min, -Infinity), num(input.value, 0) + direction * step));
  // keep the step's precision (0.1 + 0.2 …)
  const decimals = (String(step).split('.')[1] ?? '').length;
  input.value = next.toFixed(decimals);
  input.dispatchEvent(new Event('input', { bubbles: true }));
  input.dispatchEvent(new Event('change', { bubbles: true }));
}

export function steppers(root: ParentNode = document): void {
  root.querySelectorAll('.ak-stepper').forEach(sync);
  if (bound) return;
  bound = true;

  document.addEventListener('click', (event) => {
    const btn = (event.target as Element | null)?.closest?.<HTMLButtonElement>('.ak-stepper [data-ak-step]');
    const stepper = btn?.closest('.ak-stepper');
    const input = stepper?.querySelector<HTMLInputElement>('input');
    if (!btn || !stepper || !input) return;
    event.preventDefault();
    stepBy(input, Number(btn.dataset.akStep) || 1);
  });

  document.addEventListener('input', (event) => {
    const stepper = (event.target as Element | null)?.closest?.('.ak-stepper');
    if (stepper) sync(stepper);
  });
}
