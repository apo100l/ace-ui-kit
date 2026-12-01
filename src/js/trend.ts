// .ak-trend[data-ak-trend] — hover / keyboard layer over a server-rendered trend line.
// Points come from <script type="application/json" class="ak-trend__points">[[x, y, "label"], …]</script>
// (x, y in the SVG viewBox units, the label ready to show: «01.12 10:00 — 99,98%»).
// The pointer snaps a hairline to the nearest x; the point gets a dot, its label shows in the title row.
// The plot is focusable: ←/→ move one point, Home/End jump to the ends, Escape hides.
// Labels are inserted with textContent (they are data).

type Point = [number, number, string];

const prepared = new WeakSet<Element>();

function readPoints(trend: Element): Point[] {
  const raw = trend.querySelector('.ak-trend__points')?.textContent ?? '';
  try {
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed)
      ? parsed.filter((p): p is Point => Array.isArray(p) && typeof p[0] === 'number' && typeof p[1] === 'number').map((p) => [p[0], p[1], String(p[2] ?? '')])
      : [];
  } catch {
    return [];
  }
}

function prepare(trend: HTMLElement): void {
  if (prepared.has(trend)) return;
  const plot = trend.querySelector<HTMLElement>('.ak-trend__plot');
  const svg = plot?.querySelector('svg');
  const points = readPoints(trend);
  if (!plot || !svg || points.length < 2) return;
  prepared.add(trend);

  const box = svg.viewBox.baseVal;
  const w = box && box.width ? box.width : 300;
  const h = box && box.height ? box.height : 64;

  const cursor = document.createElement('span');
  const dot = document.createElement('span');
  const tip = document.createElement('span');
  cursor.className = 'ak-trend__cursor';
  dot.className = 'ak-trend__dot';
  tip.className = 'ak-trend__tip';
  tip.setAttribute('role', 'status');
  for (const el of [cursor, dot, tip]) el.hidden = true;
  plot.append(cursor, dot);
  // the readout sits in the title row (grid column 2), not over the plot
  trend.querySelector('.ak-trend__title')?.after(tip);
  if (!plot.hasAttribute('tabindex')) plot.tabIndex = 0;

  let current = -1;
  const show = (i: number): void => {
    current = Math.max(0, Math.min(points.length - 1, i));
    const [x, y, label] = points[current];
    const left = `${(x / w) * 100}%`;
    cursor.style.left = left;
    dot.style.left = left;
    dot.style.top = `${(y / h) * 100}%`;
    tip.textContent = label;
    cursor.hidden = dot.hidden = tip.hidden = false;
  };
  const hide = (): void => {
    cursor.hidden = dot.hidden = tip.hidden = true;
  };
  const nearest = (clientX: number): number => {
    const rect = plot.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * w;
    let best = 0;
    for (let i = 1; i < points.length; i++) {
      if (Math.abs(points[i][0] - x) < Math.abs(points[best][0] - x)) best = i;
    }
    return best;
  };

  plot.addEventListener('pointermove', (e) => show(nearest(e.clientX)));
  plot.addEventListener('pointerleave', () => {
    if (document.activeElement !== plot) hide();
  });
  plot.addEventListener('focus', () => show(current < 0 ? points.length - 1 : current));
  plot.addEventListener('blur', hide);
  plot.addEventListener('keydown', (e) => {
    const step: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1 };
    if (e.key in step) show(current + step[e.key]);
    else if (e.key === 'Home') show(0);
    else if (e.key === 'End') show(points.length - 1);
    else if (e.key === 'Escape') hide();
    else return;
    e.preventDefault();
  });
}

/** Adds the hover / keyboard layer to every .ak-trend[data-ak-trend] inside root (once per chart). */
export function trends(root: ParentNode = document): void {
  root.querySelectorAll<HTMLElement>('.ak-trend[data-ak-trend]').forEach(prepare);
}
