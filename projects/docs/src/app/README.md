# Base Design Language (BDL)

**Base Design Language** é o sistema de design oficial da Epogram — a base visual e de componentes sobre a qual o produto é construído. Nasceu como reimplementação fiel do **Base Web** (design system da Uber) em Angular e, depois de **testado e aprovado**, evoluiu para a fundação adotada pelo time: além dos clones do Base Web, já inclui componentes próprios da Epogram (ex.: `family-pin`).

> Esta pasta **não é mais um laboratório isolado**. É o sistema validado que serve de referência única para cores, tipografia, espaçamento, componentes e padrões de uso do produto.

Todos os componentes são _standalone_, com **signals**, **OnPush** e estilização por **design tokens** (CSS custom properties `--bdl-*`) — sem Styletron. O site de documentação é montado de forma _lazy_ em **`/bdl`** (ver [`app.routes.ts`](./app.routes.ts)).

## Objetivo

- **Fonte única da verdade** de identidade visual e comportamento de UI: o mesmo token muda o produto inteiro de uma vez.
- **Consistência e acessibilidade** por padrão — todo componente segue OnPush, signals e mira conformidade WCAG AA / AXE.
- **Velocidade de construção**: telas novas combinam peças prontas em vez de reescrever CSS e lógica.
- **Documentação navegável e pesquisável**, com exemplos vivos (stories) para designers e devs consultarem antes de implementar.

## Visão geral

- **86 componentes** em [`projects/bdl/`](../../../bdl) (clones do Base Web + componentes Epogram), com **422 stories** distribuídas em **63 grupos** — registradas em [`ladle/stories.registry.ts`](./ladle/stories.registry.ts).
- Site de docs com sidebar, busca, troca de tema (light/dark) e direção (LTR/RTL).
- Páginas de **Design System** (styles, expression, content design, product inclusion) e de **documentação** por categoria de componente.
- Mapa de conteúdo navegável em [`CONTENT-MAP.md`](./CONTENT-MAP.md) — índice "quick-find" de tudo que existe no DS, com descrição não técnica, palavras-chave e link.

## Como usar

### Navegar pela documentação

Rode a app e acesse **`/bdl`**. A partir da home você chega à página de **Components** (cada story é renderizada via `?story=<id>`), às páginas de **Design System** e ao seletor de tema/direção no topo. Use a busca da sidebar ou o [`CONTENT-MAP.md`](./CONTENT-MAP.md) para localizar um assunto.

### Consumir um componente no produto

Os componentes são _standalone_ — basta importá-los e usar o seletor `bdl-*`:

```ts
import { Component } from '@angular/core';
import { Button } from '@epogram/bdl/button';

@Component({
  selector: 'app-exemplo',
  imports: [Button],
  template: `<bdl-button kind="primary" size="default">Salvar</bdl-button>`,
})
export class ExemploComponent {}
```

A API pública de cada componente (tipos como `Kind`, `Size`, `Shape`…) fica no `*.model.ts` ao lado dele. Para ver todas as variações em ação, abra a story correspondente em `/bdl/components`.

### Aplicar os tokens e o tema

A aparência vem das **377 CSS custom properties `--bdl-*`** definidas em [`projects/bdl/src/styles/bdl-tokens.scss`](../../../bdl/src/styles/bdl-tokens.scss) — organizadas em mixins SCSS e resolvidas por tema (light/dark). Use-as no lugar de valores fixos:

```scss
.cartao {
  color: var(--bdl-content-primary);
  background: var(--bdl-background-primary);
  padding: var(--bdl-sizing-scale600);
  border-radius: var(--bdl-radius-200);
}
```

Famílias de tokens disponíveis: cor (`--bdl-background-*`, `--bdl-content-*`, `--bdl-border-*`, paletas como `--bdl-accent-*`), espaçamento (`--bdl-sizing-scale*`), raio de canto (`--bdl-radius-*`, `--bdl-button-border-radius`…) e tokens de componente. O estado de tema e direção é gerenciado por [`shared/bdl-theme.service.ts`](./shared/bdl-theme.service.ts) (signals).

## Estrutura de pastas

```
base-design-language/
├── index.routes.ts        # Todas as rotas do DS (filhas do docs-shell)
├── CONTENT-MAP.md         # Índice "quick-find" de todo o conteúdo do DS
├── components/            # 86 componentes (bdl-*): clones do Base Web + Epogram
│   └── <componente>/
│       ├── *.component.ts/.html/.scss
│       ├── *.model.ts        # tipos públicos (Kind, Size, Shape…)
│       └── *.scenarios.ts    # stories (componentes *Scenario)
├── ladle/
│   ├── ladle.model.ts        # interface BdlStory
│   └── stories.registry.ts   # registro central de todas as stories
├── navigation/
│   ├── nav.model.ts          # tipos da árvore de navegação
│   ├── nav.data.ts           # árvore (espelha routes.jsx do Base Web)
│   └── nav.config.ts         # BDL_BASE='/bdl' + helper bdlLink()
├── themes/
│   ├── theme.model.ts        # shape do BdlTheme (paridade de API)
│   └── bdl-theme.ts          # tema base
├── tokens/
│   ├── bdl-tokens.scss       # valores dos tokens --bdl-* (light/dark)
│   └── _breakpoints.scss
├── shared/
│   └── bdl-theme.service.ts  # estado de tema/direção (signals)
├── layouts/docs-shell/       # casca do site (bdl-docs-shell)
└── pages/
    ├── home/                 # landing
    ├── components/           # renderiza a story via ?story=<id>
    ├── design-system/        # styles, expression, content-design, product-inclusion
    └── document/             # action, input-control, data-display, feedback-status,
                              # surfaces, navigation, data-and-tables
```

## Convenções de nomenclatura

| Prefixo | Uso | Exemplo |
|---------|-----|---------|
| `bdl-` | Componentes do design system (selector). Classe sem prefixo. | `bdl-button` → classe `Button` |
| `bdl-s-` | Selectors de stories/cenários. | `bdl-s-accordion` → `AccordionScenario` |
| `Bdl…` | Páginas de documentação. | `BdlDesignTokensPageComponent` |
| `--bdl-*` | Design tokens (CSS custom properties). | `--bdl-color-background-primary` |
