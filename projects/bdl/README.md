<div align="center">

# @epogram/bdl

**Base Design Language** — o design system da Epogram para Angular.

[**Documentação ao vivo →**](https://basedesignlanguage.vercel.app)

89 componentes _standalone_, 350 design tokens, tema claro e escuro e textos em português, inglês e espanhol, prontos para usar.

[![npm](https://img.shields.io/npm/v/@epogram/bdl?color=000&label=npm)](https://www.npmjs.com/package/@epogram/bdl)
[![Angular](https://img.shields.io/badge/Angular-21-dd0031)](https://angular.dev)
[![license](https://img.shields.io/npm/l/@epogram/bdl?color=000)](./LICENSE)
![signals](https://img.shields.io/badge/signals-OnPush-276ef1)
![i18n](https://img.shields.io/badge/i18n-pt%20%C2%B7%20en%20%C2%B7%20es-05944f)

</div>

---

## Por que o BDL

- **Standalone, signals e OnPush** em todos os componentes. É só importar e usar, sem `NgModule`.
- **Um entry point por componente** (`@epogram/bdl/button`, `@epogram/bdl/select`…). Cada rota lazy do seu app carrega só o que usa.
- **Design tokens** (`--bdl-*`) para cor, tipografia, espaçamento, raio, sombra e movimento. Troque um token e o produto inteiro acompanha.
- **Tema claro e escuro**, aplicado em qualquer escopo da página.
- **Formulários de verdade**: `bdl-input`, `bdl-select`, `bdl-textarea` e companhia implementam `ControlValueAccessor` e funcionam com `formControlName` e `ngModel`.
- **Acessibilidade** como ponto de partida: foco visível, papéis ARIA e navegação por teclado.
- **Textos traduzidos** em pt, en e es, via `@ngx-translate`.

Os tokens e o desenho dos componentes nasceram do [Base Web](https://github.com/uber/baseweb) e foram reimplementados em Angular, com componentes próprios para produto (editor HTML, upload de arquivos, avaliação, votação, entre outros).

## Instalação

```bash
npm install @epogram/bdl
```

O pacote usa as dependências que o seu app já tem, declaradas como _peer dependencies_:

```bash
npm install @angular/cdk @ngx-translate/core @ngx-translate/http-loader \
  @maskito/core @maskito/angular @maskito/kit @maskito/phone \
  libphonenumber-js lottie-web
```

| Peer | Versão |
|---|---|
| `@angular/core`, `common`, `forms`, `router`, `cdk` | `^21.2` |
| `@ngx-translate/core` | `^17` |
| `@maskito/*` | `^5.3` |
| `libphonenumber-js` · `lottie-web` | `^1.13` · `^5.13` |

## Configuração

São três passos: providers, estilos e fontes.

### 1. Providers

```ts
// app.config.ts
import { ApplicationConfig } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideTranslateService } from '@ngx-translate/core';
import { provideTranslateHttpLoader } from '@ngx-translate/http-loader';
import { provideBdl } from '@epogram/bdl';

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(),
    provideTranslateService({ lang: 'pt', fallbackLang: 'pt' }),
    provideTranslateHttpLoader({ prefix: './i18n/', suffix: '.json' }),
    provideBdl({ locale: 'pt-BR' }), // sempre depois do provideTranslateService
  ],
};
```

`provideBdl` registra o seu `TranslateService` como tradutor dos componentes e define o locale de números e nomes de países.

### 2. Estilos e textos

```scss
// styles.scss
@use '@epogram/bdl/styles/bdl-tokens';
@use '@epogram/bdl/styles/bdl-tones';
@import '@angular/cdk/overlay-prebuilt.css'; // popover, menu, select
```

Os textos dos componentes vêm no pacote. Copie-os para a pasta que o loader lê:

```jsonc
// angular.json → projects.<app>.architect.build.options.assets
{ "glob": "*.json", "input": "node_modules/@epogram/bdl/i18n", "output": "i18n" }
```

Se o seu app já tem arquivos de idioma, mescle as chaves dos JSON do pacote nos seus. Os namespaces usados são `bdl` e `editor`, mais algumas chaves de `common` e `form`.

### 3. Fontes e ícones

```html
<!-- index.html -->
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;700;800&family=Roboto+Mono:wght@400;500;700&display=swap" />
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200" />
```

Por fim, envolva a área que usa o BDL com `.bdl-root`. É nesse escopo que os tokens existem:

```html
<!-- app.html -->
<div class="bdl-root">
  <router-outlet />
</div>
```

## Exemplos

### Botões

```ts
import { Component } from '@angular/core';
import { Button } from '@epogram/bdl/button';

@Component({
  selector: 'app-actions',
  imports: [Button],
  template: `
    <bdl-button (buttonClick)="save()">Salvar</bdl-button>
    <bdl-button kind="secondary">Cancelar</bdl-button>
    <bdl-button kind="tertiary" size="compact">Ver mais</bdl-button>
    <bdl-button kind="dangerPrimary" [isLoading]="deleting">Excluir</bdl-button>
    <bdl-button shape="pill" [block]="true">Continuar</bdl-button>
  `,
})
export class ActionsComponent {
  deleting = false;
  save() {}
}
```

| Input | Valores |
|---|---|
| `kind` | `primary` · `secondary` · `tertiary` · `outline` · `accent` · `dangerPrimary` · `dangerSecondary` · `dangerTertiary` |
| `size` | `mini` · `compact` · `default` · `large` |
| `shape` | `default` · `pill` · `round` · `circle` · `square` |
| `isLoading` · `isSelected` · `disabled` · `block` | `boolean` |

### Formulário

```ts
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { BdlInput } from '@epogram/bdl/input';
import { Select } from '@epogram/bdl/select';
import { BdlTextarea } from '@epogram/bdl/textarea';
import { Button } from '@epogram/bdl/button';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule, BdlInput, Select, BdlTextarea, Button],
  template: `
    <form [formGroup]="form" (ngSubmit)="send()">
      <bdl-input formControlName="email" type="email" placeholder="voce@empresa.com" [clearable]="true">
        <span bdlInputStart>@</span>
      </bdl-input>

      <bdl-select
        formControlName="topic"
        [options]="topics"
        placeholder="Assunto"
        ariaLabel="Assunto" />

      <bdl-textarea formControlName="message" placeholder="Sua mensagem" />

      <bdl-button type="submit" [disabled]="form.invalid">Enviar</bdl-button>
    </form>
  `,
})
export class ContactComponent {
  private readonly fb = inject(FormBuilder);

  readonly topics = [
    { id: 'sales', label: 'Comercial' },
    { id: 'support', label: 'Suporte' },
    { id: 'press', label: 'Imprensa' },
  ];

  readonly form = this.fb.group({ email: [''], topic: [''], message: [''] });

  send() {
    console.log(this.form.value); // { email, topic: 'support', message }
  }
}
```

O `bdl-select` lê o rótulo e o valor das opções por `labelKey` (padrão `label`) e `valueKey` (padrão `id`). Também aceita grupos (`{ 'Grupo A': [...], 'Grupo B': [...] }`), seleção múltipla (`[multi]="true"`), busca e criação de opções (`[creatable]="true"`).

### Modal

```ts
import { Component, signal } from '@angular/core';
import { Button } from '@epogram/bdl/button';
import { BdlModal, BdlModalBody, BdlModalButton, BdlModalFooter, BdlModalHeader } from '@epogram/bdl/modal';

@Component({
  selector: 'app-confirm',
  imports: [Button, BdlModal, BdlModalHeader, BdlModalBody, BdlModalFooter, BdlModalButton],
  template: `
    <bdl-button (buttonClick)="open.set(true)">Publicar</bdl-button>

    <bdl-modal [isOpen]="open()" (modalClose)="open.set(false)">
      <bdl-modal-header>Publicar o vídeo?</bdl-modal-header>
      <bdl-modal-body>Ele fica visível para todos os seguidores do canal.</bdl-modal-body>
      <bdl-modal-footer>
        <bdl-modal-button kind="tertiary" (buttonClick)="open.set(false)">Agora não</bdl-modal-button>
        <bdl-modal-button (buttonClick)="publish()">Publicar</bdl-modal-button>
      </bdl-modal-footer>
    </bdl-modal>
  `,
})
export class ConfirmComponent {
  readonly open = signal(false);
  publish() {
    this.open.set(false);
  }
}
```

### Toast

```ts
import { Component, inject } from '@angular/core';
import { Button } from '@epogram/bdl/button';
import { BdlToasterContainer, BdlToasterService } from '@epogram/bdl/toast';

@Component({
  selector: 'app-root',
  imports: [Button, BdlToasterContainer],
  template: `
    <bdl-button (buttonClick)="saved()">Salvar</bdl-button>
    <bdl-toaster-container placement="bottomRight" [autoHideDuration]="3000" />
  `,
})
export class AppComponent {
  private readonly toaster = inject(BdlToasterService);

  saved() {
    this.toaster.positive('Alterações salvas.');
    // também: info(), warning(), negative() e dismiss(key)
  }
}
```

### Avatar, tags e abas

```html
<bdl-avatar name="Vivian Reis" size="48px" />            <!-- sem foto: iniciais "VR" num tom fixo por nome -->
<bdl-avatar name="Ana Lima" src="/fotos/ana.jpg" />

<bdl-tag kind="positive">Aprovado</bdl-tag>
<bdl-tag kind="warning" [closeable]="true" (actionClick)="remove()">Pendente</bdl-tag>

<bdl-tabs>
  <bdl-tab title="Visão geral">…</bdl-tab>
  <bdl-tab title="Métricas">…</bdl-tab>
  <bdl-tab title="Configurações" [disabled]="true">…</bdl-tab>
</bdl-tabs>
```

## Tema claro e escuro

Por padrão, tudo dentro de `.bdl-root` usa o tema claro. Para o escuro, há duas formas:

```html
<!-- a página inteira segue a classe do <html> -->
<html class="dark"> … <div class="bdl-root">…</div> … </html>

<!-- ou um escopo fixo, independente do resto -->
<section class="bdl-root" data-bdl-theme="dark">…</section>
<section class="bdl-root" data-bdl-theme="light">…</section>
```

## Design tokens

Use os tokens no seu CSS no lugar de valores fixos. Eles mudam com o tema sozinhos.

```scss
@use '@epogram/bdl/styles/breakpoints' as bp;

.card {
  padding: var(--bdl-sizing-scale600);
  border-radius: var(--bdl-radius-300);
  background: var(--bdl-background-primary);
  color: var(--bdl-content-primary);
  font: var(--bdl-font-LabelMedium);

  @include bp.media('medium') {   // small 320px · medium 600px · large 1136px
    padding: var(--bdl-sizing-scale800);
  }
}
```

| Família | Exemplos |
|---|---|
| Cor | `--bdl-content-primary` · `--bdl-background-primary` · `--bdl-accent` · `--bdl-border-opaque` |
| Tipografia | `--bdl-font-family` · `--bdl-font-LabelMedium` · `--bdl-font-ParagraphMedium` · `--bdl-font-HeadingSmall` |
| Espaçamento | `--bdl-sizing-scale100` … `--bdl-sizing-scale1600` |
| Raio | `--bdl-radius-100` … `--bdl-radius-500` |

## Componentes

Cada linha é um entry point: `import { … } from '@epogram/bdl/<nome>'`.

| Categoria | Componentes |
|---|---|
| **Ações** | `button` · `button-group` · `button-timed` · `button-upload` · `splitbutton` · `sliding-button` · `link` · `follow-button` · `button-like` · `button-inscription` |
| **Formulário** | `input` · `textarea` · `select` · `combobox` · `autocomplete` · `checkbox` · `checkbox-group` · `check-list` · `radio` · `radio-button` · `switch` · `toggle-check` · `slider` · `pin-code` · `phone-input` · `datepicker` · `timepicker` · `timezonepicker` · `rating` · `vote-choice` · `select-button` · `select-button-option` · `help-tags` · `file-uploader` · `file-uploader-basic` · `payment-card` |
| **Conteúdo** | `html-editor` · `step-text` · `emoji-picker` · `typography` · `heading` · `icon` · `lottie` · `aspect-ratio-box` · `divider` |
| **Exibição de dados** | `table` · `table-semantic` · `table-grid` · `data-table` · `list` · `section-list` · `tree-view` · `dnd-list` · `accordion` · `card` · `avatar` · `badge` · `tag` · `message-card` · `chip-scroll` · `infinite-scroll` |
| **Navegação** | `tabs` · `app-nav-bar` · `header-navigation` · `side-navigation` · `mobile-header` · `flyout-menu` · `menu` · `breadcrumbs` · `pagination` · `stepper` · `progress-steps` · `step-page` · `search-bar` · `filter-menu` |
| **Feedback** | `toast` · `snackbar` · `notification` · `notification-item` · `banner` · `tooltip` · `popover` · `progress-bar` · `spinner` · `spinner-steps` · `skeleton` |
| **Sobreposição** | `modal` · `drawer` · `bottom-sheet` |

O entry point raiz, `@epogram/bdl`, traz `provideBdl`, as funções de tradução (`tr`, `trCount`, `countText`), o pipe `plural` e os utilitários de avatar (`toneOf`, `initialsOf`).

## Documentação

**[basedesignlanguage.vercel.app](https://basedesignlanguage.vercel.app)**: o site de documentação, com todas as variações de cada componente rodando ao vivo, além das páginas de tokens, tipografia, cores e escrita.

## Licença

[MIT](./LICENSE) © Epogram. Os valores dos tokens e o desenho dos componentes derivam do [Base Web](https://github.com/uber/baseweb) (© Uber Technologies, Inc., MIT). A fonte Uber Move aparece só como nome de família, como primeira opção, e não é distribuída. Na falta dela, o navegador usa Inter e Plus Jakarta Sans.
