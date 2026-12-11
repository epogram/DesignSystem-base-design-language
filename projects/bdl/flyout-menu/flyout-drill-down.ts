import { Injectable, computed, signal } from '@angular/core';

/**
 * Um nível de drill-down aberto POR DENTRO de um item-componente da gaveta.
 *
 * `title` substitui o título do cabeçalho enquanto o nível está no topo; `back` é o que o
 * botão de voltar do cabeçalho executa.
 */
export interface FlyoutSubLevel {
  /** Título do cabeçalho. Passa pelo `translate` do header — chave de i18n ou texto puro. */
  title: string;
  /** Executado quando o nível é retirado da pilha. Deve apenas desfazer o estado da tela. */
  back: () => void;
}

/**
 * A pilha de níveis que um item-componente abre DENTRO de si.
 *
 * ── O PROBLEMA QUE ISTO RESOLVE ─────────────────────────────────────────────
 * O `bdl-flyout-nav` tem três níveis fixos (`sections → items → detail`), e o componente
 * embutido é sempre o último. Uma tela que tem dois níveis PRÓPRIOS (índice e documento, em
 * "Termos e Políticas"; índice e artigo, na Central de Ajuda) não tinha como participar
 * dessa pilha: o botão de voltar do cabeçalho sairia da tela inteira, então cada tela
 * desenhava um segundo "voltar" dentro do corpo.
 *
 * Dois botões de voltar na mesma gaveta, um no cabeçalho e outro logo abaixo, fazendo coisas
 * diferentes — é o tipo de duplicação que a pessoa só entende depois de clicar no errado.
 *
 * ── O QUE ESTE SERVIÇO É, E O QUE ELE NÃO É ─────────────────────────────────
 * É só uma pilha de `{ título, voltar }`. O BDL continua sem conhecer componente de app: quem
 * empurra o nível é a tela, e o que ela empurra é uma função dela mesma.
 *
 * Fornecido por `BdlFlyoutNav`, então só existe DENTRO da gaveta. Em modo página, a mesma
 * tela injeta `{ optional: true }`, recebe `null` e mantém o próprio controle de voltar —
 * que ali é necessário, porque não há cabeçalho de gaveta nenhum. Um componente, dois
 * chromes, e o voltar de cada um pertence ao chrome dele.
 */
@Injectable()
export class FlyoutDrillDown {
  private readonly levels = signal<FlyoutSubLevel[]>([]);

  /** O nível no topo, ou `null` quando a tela está no próprio nível raiz. */
  readonly current = computed<FlyoutSubLevel | null>(() => this.levels().at(-1) ?? null);

  readonly depth = computed(() => this.levels().length);

  push(level: FlyoutSubLevel): void {
    this.levels.update((stack) => [...stack, level]);
  }

  /**
   * Troca o nível do topo em vez de empilhar outro.
   *
   * É o caso de uma tela que anda LATERALMENTE dentro do mesmo nível: na Central de Ajuda,
   * abrir um artigo "relacionado" a partir de outro artigo continua a um passo do índice, e
   * empilhar faria a seta do cabeçalho precisar de dois cliques para voltar de onde a pessoa
   * enxerga um passo só.
   *
   * Sem nível nenhum na pilha, empurra — assim quem chama não precisa saber em que estado
   * está.
   */
  replaceTop(level: FlyoutSubLevel): void {
    this.levels.update((stack) => (stack.length ? [...stack.slice(0, -1), level] : [level]));
  }

  /**
   * Retira o nível do topo e executa o `back` dele.
   *
   * A ordem importa: o nível sai da pilha ANTES de o callback rodar. Se o callback voltasse a
   * chamar `pop` (uma tela que reaproveita o próprio método de voltar), a pilha já estaria
   * vazia e a recursão pararia sozinha.
   */
  pop(): boolean {
    const top = this.current();
    if (!top) return false;

    this.levels.update((stack) => stack.slice(0, -1));
    top.back();
    return true;
  }

  /**
   * Esvazia a pilha SEM executar os callbacks.
   *
   * É o que a navegação da gaveta usa ao trocar de item ou reabrir o menu: nesses casos o
   * componente que empurrou o nível está sendo destruído, e chamar o `back` dele seria mexer
   * no estado de uma tela que não existe mais.
   *
   * ── POR QUE `update` E NÃO `if (this.levels().length) set([])` ──────────────
   * Porque `clear()` é chamado de dentro do `effect` que reabre a gaveta no nível raiz
   * (`BdlFlyoutMenu` → `nav.reset()`), e `levels()` ali seria uma LEITURA: o effect passaria
   * a depender desta pilha. O ciclo que isso produz foi medido no navegador — abrir um
   * documento empurrava um nível, o effect re-disparava, `reset()` levava a gaveta de volta
   * para a lista de seções, e a tela sumia no clique.
   *
   * `update` lê o valor sem registrar dependência, e devolver a MESMA referência quando já
   * está vazia evita notificar à toa.
   */
  clear(): void {
    this.levels.update((stack) => (stack.length ? [] : stack));
  }
}
