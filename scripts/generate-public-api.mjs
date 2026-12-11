// Gera a API pública de @epogram/bdl.
//
//   npm run generate:api   (rode sempre que criar ou remover um arquivo na lib)
//
// - Primário (@epogram/bdl): projects/bdl/src/public-api.ts — i18n, utils e provideBdl.
// - Um entry point secundário por componente (@epogram/bdl/<pasta>): projects/bdl/<pasta>/index.ts,
//   com um `export *` por arquivo .ts da pasta. Entry points separados deixam o app carregar
//   cada componente só na rota que o usa (um bundle único iria inteiro para o carregamento inicial).
import { existsSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const pkg = resolve(dirname(fileURLToPath(import.meta.url)), '../projects/bdl');
const HEADER = '// Gerado por scripts/generate-public-api.mjs. Não edite à mão.\n';
const posix = (p) => p.split(sep).join('/');
const walk = (d) =>
  readdirSync(d).flatMap((n) => {
    const f = join(d, n);
    return statSync(f).isDirectory() ? walk(f) : [f];
  });
const sources = (dir) =>
  walk(dir)
    .filter((f) => f.endsWith('.ts') && !/\.(spec|scenarios)\.ts$/.test(f) && !f.endsWith(`${sep}index.ts`))
    .map((f) => './' + posix(relative(dir, f)).replace(/\.ts$/, ''))
    .sort();
const barrel = (files) => HEADER + files.map((f) => `export * from '${f}';`).join('\n') + '\n';

// primário
const src = join(pkg, 'src');
writeFileSync(join(src, 'public-api.ts'), barrel(sources(join(src, 'lib')).map((f) => f.replace('./', './lib/'))));

// secundários: toda pasta de projects/bdl com ng-package.json
const entries = readdirSync(pkg).filter((d) => existsSync(join(pkg, d, 'ng-package.json')) && d !== 'src');
for (const e of entries) writeFileSync(join(pkg, e, 'index.ts'), barrel(sources(join(pkg, e))));
console.log(`@epogram/bdl + ${entries.length} entry points`);
