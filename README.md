# Base Design Language (BDL)

Design system da Epogram: componentes Angular, tokens e textos, publicados como o pacote **`@epogram/bdl`**, e o site de documentação, que roda como serviço próprio.

```
projects/
├─ bdl/    → biblioteca @epogram/bdl (ng-packagr)
│  ├─ <componente>/  um entry point por componente: @epogram/bdl/<componente> (index.ts gerado)
│  ├─ src/lib/       entry point primário @epogram/bdl: provideBdl, tr/trCount, PluralPipe, toneOf
│  ├─ src/styles/    tokens --bdl-* (bdl-tokens, bdl-tones, breakpoints)
│  └─ src/i18n/      textos dos componentes (pt, en, es)
└─ docs/   → site de documentação (app Angular, montado em /bdl)
   └─ src/app/scenarios/   stories de cada componente
```

Por que um entry point por componente: com um bundle único, o esbuild do app não consegue separar os componentes por rota lazy, e tudo vai para o carregamento inicial (no web, 487 KB virariam 1,41 MB). Com entry points separados, cada rota carrega só o que usa.

Entre componentes, importe pelo pacote (`import { Button } from '@epogram/bdl/button'`), nunca por caminho relativo (`../button/...`): o ng-packagr compila cada entry point isolado. Ciclos entre componentes não são permitidos.

## Scripts

| Comando | O que faz |
|---|---|
| `npm start` | Sobe o site de docs em `http://localhost:4300/bdl`, compilando a lib direto do fonte |
| `npm run build` | Gera a API pública, compila a lib (`dist/bdl`) e o site (`dist/docs`) |
| `npm run watch:lib` | Recompila a lib a cada mudança (para testar no app com `npm link`) |
| `npm run pack` | Compila a lib e gera `dist/bdl/epogram-bdl-<versão>.tgz` |
| `npm run publish:lib` | Compila e publica no npm (público; requer aprovação em Staged Packages) |
| `npm run generate:api` | Regera `projects/bdl/src/public-api.ts` (rode ao criar ou remover arquivos na lib) |
| `npm run extract:i18n` | Recopia os textos usados pela lib a partir dos arquivos de idioma do app web |

## Usar no app

```bash
npm install @epogram/bdl
```

```ts
// app.config.ts — depois de provideTranslateService
import { provideBdl } from '@epogram/bdl';

providers: [provideBdl({ locale: 'pt-BR' })];
```

```scss
// styles.scss
@use '@epogram/bdl/styles/bdl-tokens';
@use '@epogram/bdl/styles/bdl-tones';
```

```ts
import { Button } from '@epogram/bdl/button';
import { Option, Select } from '@epogram/bdl/select';
```

Peer dependencies: Angular 21 (`core`, `common`, `forms`, `router`, `cdk`), `@ngx-translate/core` 17, Maskito 5, `libphonenumber-js` e `lottie-web`.

### Textos

Os componentes traduzem pelo `TranslateService` do app. As chaves que eles usam (namespaces `bdl` e `editor`, mais algumas de `common`, `form` etc.) vêm em `@epogram/bdl/i18n/{pt,en,es}.json`. O app pode mantê-las nos próprios arquivos de idioma (é o caso do web) ou mesclar os arquivos do pacote nos seus.

### Criar um componente

1. Crie a pasta `projects/bdl/<nome>/` com o componente e um `ng-package.json` contendo `{ "lib": { "entryFile": "index.ts" } }`.
2. `npm run generate:api` (gera o `index.ts`).
3. Escreva os scenarios em `projects/docs/src/app/scenarios/<nome>/` e registre as stories em `projects/docs/src/app/ladle/stories.registry.ts`.

## Publicar

O pacote é público no npm: https://www.npmjs.com/package/@epogram/bdl (org `epogram`). Instalar não precisa de token.

1. Suba a versão em `projects/bdl/package.json` (semver; nunca republique uma versão existente).
2. Crie a tag `bdl-v<versão>` e faça push. O workflow `.github/workflows/publish.yml` compila e publica usando o secret `NPM_TOKEN` (token granular com escrita em `@epogram`).
3. **A conta usa publicação em etapas (Staged Packages):** a versão só aparece no registry depois de aprovada em npmjs.com → Staged Packages.

Para publicar da sua máquina: `npm login`, depois `npm run publish:lib` (e a aprovação do passo 3).

## Deploy do site

`npm run build:docs` gera `dist/docs/browser`, um SPA estático. Na Vercel, o `vercel.json` já define o comando de build, o diretório de saída e o fallback de SPA (toda rota responde `index.html`). Em outro host, configure o mesmo.

## Licença

MIT (ver `LICENSE`). Os valores dos tokens foram transcritos do Base Web (Uber, licença MIT, v18.1.0), e a atribuição vai no `LICENSE` do pacote. A fonte Uber Move é proprietária e não é distribuída.
