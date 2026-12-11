// Copia dos arquivos de idioma do app web os textos que os componentes da lib usam,
// para projects/bdl/src/i18n/{pt,en,es}.json (publicados em @epogram/bdl/i18n/*.json).
//
// Uso: npm run extract:i18n -- [pasta-i18n-do-app]
//
// Namespaces da lib (WHOLE) entram inteiros, porque há chaves montadas em runtime
// (`bdl.filter.${x}`); dos demais, só as chaves (ou subárvores) que aparecem literalmente no código.
import { mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const WHOLE = ['bdl', 'editor'];

const src = resolve(process.argv[2] ?? '../web-creator-led-career-network/src/assets/i18n');
const lib = resolve('projects/bdl/src/lib');
const out = resolve('projects/bdl/src/i18n');

const walk = (d) =>
  readdirSync(d).flatMap((n) => (statSync(join(d, n)).isDirectory() ? walk(join(d, n)) : [join(d, n)]));
const code = walk(lib)
  .filter((f) => /\.(ts|html)$/.test(f))
  .map((f) => readFileSync(f, 'utf8'))
  .join('\n');

const get = (obj, key) => key.split('.').reduce((o, k) => (o && typeof o === 'object' ? o[k] : undefined), obj);
const set = (obj, key, value) => {
  const parts = key.split('.');
  let o = obj;
  for (const p of parts.slice(0, -1)) o = o[p] = o[p] && typeof o[p] === 'object' ? o[p] : {};
  o[parts[parts.length - 1]] = value;
};

const pt = JSON.parse(readFileSync(join(src, 'pt.json'), 'utf8'));
const candidates = new Set(code.match(/[a-z][A-Za-z0-9]*(?:\.[A-Za-z0-9_]+)+/g) ?? []);
const keys = [...candidates]
  .filter((k) => !WHOLE.includes(k.split('.')[0]))
  .filter((k) => get(pt, k) !== undefined || get(pt, `${k}.one`) !== undefined)
  .sort();
console.log(`namespaces inteiros: ${WHOLE.join(', ')} | chaves avulsas: ${keys.length}`);

mkdirSync(out, { recursive: true });
for (const lang of ['pt', 'en', 'es']) {
  const all = JSON.parse(readFileSync(join(src, `${lang}.json`), 'utf8'));
  const subset = {};
  for (const n of WHOLE) if (n in all) subset[n] = all[n];
  for (const k of keys) {
    if (get(all, k) !== undefined) set(subset, k, get(all, k));
    for (const form of ['one', 'other']) {
      const v = get(all, `${k}.${form}`);
      if (v !== undefined) set(subset, `${k}.${form}`, v);
    }
  }
  writeFileSync(join(out, `${lang}.json`), JSON.stringify(subset, null, 2) + '\n');
}
