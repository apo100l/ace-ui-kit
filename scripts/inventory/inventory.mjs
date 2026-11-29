#!/usr/bin/env node
// Inventory of legacy Ace Admin / Bootstrap 3 usage in a host project.
//
//   node scripts/inventory/inventory.mjs --config scripts/inventory/smart-ek.config.json --root ../smart-ek.ru
//
// Scans the configured sources for CSS classes (HTML/Blade class="", PHP ['class' => ''],
// JS addClass()/selectors), data-* attributes, jQuery/Bootstrap plugin calls and the legacy
// assets the project loads, classifies every class with rules.mjs and writes
// <out>.md (human report) and <out>.json (machine-readable) next to each other.
// No dependencies: Node >= 20.

import { readFileSync, readdirSync, statSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, extname, join, relative, resolve } from 'node:path';
import { classify, PLUGINS } from './rules.mjs';

const args = Object.fromEntries(
  process.argv.slice(2).reduce((acc, cur, i, all) => (cur.startsWith('--') ? [...acc, [cur.slice(2), all[i + 1]]] : acc), [])
);
if (!args.config || !args.root) {
  console.error('Usage: inventory.mjs --config <file.json> --root <project dir> [--out <path without extension>]');
  process.exit(1);
}

const config = JSON.parse(readFileSync(args.config, 'utf8'));
const root = resolve(args.root);
const out = resolve(args.out ?? config.out);

// ---------- file collection ----------

const exts = new Set(config.extensions ?? ['.php', '.js', '.ts', '.tsx', '.html']);
const exclude = (config.exclude ?? []).map((p) => new RegExp(p));

function collect(entry) {
  const abs = join(root, entry);
  if (!existsSync(abs)) {
    console.warn(`skip (missing): ${entry}`);
    return [];
  }
  if (statSync(abs).isFile()) return [abs];
  return readdirSync(abs, { recursive: true })
    .map((p) => join(abs, String(p)))
    .filter((p) => exts.has(extname(p)) && statSync(p).isFile());
}

const files = [...new Set(config.include.flatMap(collect))]
  .filter((abs) => !exclude.some((re) => re.test(relative(root, abs))))
  .sort();

// ---------- extraction ----------

const TOKEN = /^-?[a-zA-Z_][\w-]*$/;
const stripTemplating = (s) =>
  s
    .replace(/\{\{\{?[\s\S]*?\}?\}\}/g, ' ')
    .replace(/<\?(php|=)?[\s\S]*?\?>/g, ' ')
    .replace(/@\w+\s*(\([^)]*\))?/g, ' ')
    .replace(/\$\{[^}]*\}/g, ' ')
    .replace(/['"]\s*\.\s*\$?[\w>()-]+\s*\.\s*['"]/g, ' '); // PHP 'a '.$x.' b'

const splitClasses = (s) => stripTemplating(s).split(/\s+/).filter((t) => TOKEN.test(t));

const RE = {
  htmlClass: /\bclass\s*=\s*(["'])([\s\S]*?)\1/g,
  phpClass: /['"](?:class|icon)['"]\s*=>\s*(["'])(.*?)\1/g, // incl. menu icons: 'icon' => 'fa fa-home'
  jsClassOp: /\.(?:addClass|removeClass|toggleClass|hasClass)\(\s*(["'`])(.*?)\1/g,
  jsSelector: /(?:\$|jQuery|querySelector(?:All)?|closest|find|is|not|filter|children|parents?)\(\s*(["'`])(.*?)\1/g,
  selectorClass: /\.(-?[a-zA-Z_][\w-]*)/g,
  dataAttr: /\bdata-([a-z][\w-]*)\s*=/g,
  phpDataAttr: /['"]data-([a-z][\w-]*)['"]\s*=>/g,
  assetRef: /['"]((?:js|css)\/[^'"]+\.(?:js|css))['"]/g,
  pluginCall: new RegExp(`\\.(${Object.keys(PLUGINS).join('|')})\\(`, 'g'),
  globalPlugin: /\b(CKEDITOR\.replace|CodeMirror\.fromTextArea|CodeMirror\()|\bnew\s+(Swiper|Sortable)\b/g
};

const classes = new Map(); // name -> { count, files: Map(file -> count) }
const dataAttrs = new Map();
const plugins = new Map();

function bump(map, key, file) {
  const entry = map.get(key) ?? { count: 0, files: new Map() };
  entry.count += 1;
  entry.files.set(file, (entry.files.get(file) ?? 0) + 1);
  map.set(key, entry);
}

for (const abs of files) {
  const file = relative(root, abs);
  const src = readFileSync(abs, 'utf8');
  const isScript = /\.(m?js|tsx?)$/.test(file);

  for (const m of src.matchAll(RE.htmlClass)) splitClasses(m[2]).forEach((c) => bump(classes, c, file));
  if (file.endsWith('.php')) for (const m of src.matchAll(RE.phpClass)) splitClasses(m[2]).forEach((c) => bump(classes, c, file));

  // JS lives in .js files and in inline <script> blocks of templates
  const scripts = isScript ? [src] : [...src.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  for (const js of scripts) {
    for (const m of js.matchAll(RE.jsClassOp)) splitClasses(m[2]).forEach((c) => bump(classes, c, file));
    for (const m of js.matchAll(RE.jsSelector)) {
      const selector = m[2].replace(/\$\{[^}]*\}/g, ' ');
      if (selector.trimStart().startsWith('<')) continue; // $('<div class="…">') — covered by htmlClass
      for (const s of selector.matchAll(RE.selectorClass)) if (TOKEN.test(s[1])) bump(classes, s[1], file);
    }
    for (const m of js.matchAll(RE.pluginCall)) bump(plugins, m[1], file);
    for (const m of js.matchAll(RE.globalPlugin)) bump(plugins, (m[1] ?? m[2]).replace(/\($/, ''), file);
  }
  for (const m of src.matchAll(RE.dataAttr)) bump(dataAttrs, m[1], file);
  if (file.endsWith('.php')) for (const m of src.matchAll(RE.phpDataAttr)) bump(dataAttrs, m[1], file);
}

// ---------- legacy assets ----------

const assets = [];
for (const dir of config.assetDirs ?? []) {
  const abs = join(root, dir);
  if (!existsSync(abs)) continue;
  for (const name of readdirSync(abs)) {
    const p = join(abs, name);
    assets.push({ path: relative(root, p), dir: statSync(p).isDirectory() });
  }
}

const assetRefs = [];
for (const loader of config.assetLoaders ?? []) {
  const abs = join(root, loader);
  if (!existsSync(abs)) continue;
  for (const m of readFileSync(abs, 'utf8').matchAll(RE.assetRef)) assetRefs.push({ loader, path: m[1] });
}

// ---------- report ----------

const topFiles = (entry, n = 3) =>
  [...entry.files.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, n)
    .map(([f, c]) => `${f.replace(/^.*\//, '')}${c > 1 ? ` ×${c}` : ''}`)
    .join(', ');

const classRows = [...classes.entries()]
  .map(([name, e]) => ({ name, ...classify(name), count: e.count, files: e.files.size, top: topFiles(e), fileList: [...e.files.keys()] }))
  .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));

const groups = new Map();
for (const row of classRows) groups.set(row.category, [...(groups.get(row.category) ?? []), row]);
const CATEGORY_ORDER = ['ace', 'bootstrap', 'grid', 'icons', 'plugin', 'utility', 'state', 'project'];
const orderedGroups = [...groups.entries()].sort((a, b) => CATEGORY_ORDER.indexOf(a[0]) - CATEGORY_ORDER.indexOf(b[0]));

const pluginRows = [...plugins.entries()]
  .map(([name, e]) => ({ name, ...(PLUGINS[name] ?? PLUGINS[name.split('.')[0]] ?? { lib: name, replacement: '?' }), count: e.count, top: topFiles(e, 4) }))
  .sort((a, b) => b.count - a.count);

const dataRows = [...dataAttrs.entries()]
  .map(([name, e]) => ({ name, count: e.count, files: e.files.size, top: topFiles(e) }))
  .sort((a, b) => b.count - a.count);

const LABELS = {
  ace: 'Ace Admin',
  bootstrap: 'Bootstrap 3 — компоненты',
  grid: 'Bootstrap 3 — сетка',
  icons: 'Иконки (Font Awesome 3/4)',
  plugin: 'Хуки jQuery-плагинов',
  utility: 'Утилиты (Ace/BS3)',
  state: 'Состояния',
  project: 'Собственные классы проекта'
};

const md = [];
md.push(`# Инвентаризация: ${config.name}`, '');
md.push(`> Сгенерировано \`scripts/inventory/inventory.mjs\` ${new Date().toISOString().slice(0, 10)}. Не редактировать вручную — перезапустить скрипт.`, '');
md.push('## Сводка', '');
md.push('| | |', '|---|---|');
md.push(`| Просканировано файлов | ${files.length} |`);
md.push(`| Уникальных классов | ${classRows.length} (${classRows.reduce((s, r) => s + r.count, 0)} употреблений) |`);
for (const [cat, rows] of orderedGroups) md.push(`| — ${LABELS[cat] ?? cat} | ${rows.length} классов, ${rows.reduce((s, r) => s + r.count, 0)} употреблений |`);
md.push(`| \`data-*\` атрибутов | ${dataRows.length} |`);
md.push(`| Вызовов плагинов | ${pluginRows.reduce((s, r) => s + r.count, 0)} (${pluginRows.length} разных) |`);
md.push('', 'Источники: ' + config.include.map((p) => `\`${p}\``).join(', '), '');

md.push('## Плагины (JS)', '');
md.push('| Вызов | Библиотека | Употреблений | Где | Замена в kit |', '|---|---|---:|---|---|');
for (const r of pluginRows) md.push(`| \`${/^[A-Z]/.test(r.name) ? '' : '.'}${r.name}()\` | ${r.lib} | ${r.count} | ${r.top} | ${r.replacement} |`);
md.push('');

for (const [cat, rows] of orderedGroups) {
  md.push(`## ${LABELS[cat] ?? cat}`, '');
  md.push('| Класс | Употреблений | Файлов | Где чаще всего | Замена в kit |', '|---|---:|---:|---|---|');
  for (const r of rows) md.push(`| \`${r.name}\` | ${r.count} | ${r.files} | ${r.top} | ${r.replacement} |`);
  md.push('');
}

md.push('## data-* атрибуты', '');
md.push('| Атрибут | Употреблений | Файлов | Где |', '|---|---:|---:|---|');
for (const r of dataRows) md.push(`| \`data-${r.name}\` | ${r.count} | ${r.files} | ${r.top} |`);
md.push('');

if (assetRefs.length) {
  md.push('## Явно подключаемые ассеты', '');
  for (const loader of [...new Set(assetRefs.map((a) => a.loader))]) {
    md.push(`Из \`${loader}\` (в порядке подключения):`, '');
    for (const a of assetRefs.filter((x) => x.loader === loader)) md.push(`- \`${a.path}\``);
    md.push('');
  }
}

if (assets.length) {
  md.push('## Содержимое legacy-папок (подключаются целиком)', '');
  for (const a of assets) md.push(`- \`${a.path}${a.dir ? '/' : ''}\``);
  md.push('');
}

mkdirSync(dirname(out), { recursive: true });
writeFileSync(`${out}.md`, md.join('\n'));
writeFileSync(
  `${out}.json`,
  JSON.stringify(
    {
      name: config.name,
      files: files.length,
      classes: classRows.map(({ top, ...r }) => r),
      plugins: pluginRows,
      dataAttributes: dataRows,
      assetRefs,
      assets
    },
    null,
    2
  ) + '\n'
);
console.log(`${files.length} files, ${classRows.length} classes, ${pluginRows.length} plugins -> ${relative(process.cwd(), out)}.{md,json}`);
