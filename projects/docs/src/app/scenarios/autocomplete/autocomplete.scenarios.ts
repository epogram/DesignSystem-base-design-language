import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { BdlAutocomplete } from '@epogram/bdl/autocomplete';

interface Person {
  readonly id: string;
  readonly name: string;
  readonly email: string;
  readonly team: string;
}

const PEOPLE: Person[] = [
  { id: '1', name: 'Ana Beatriz Moreira', email: 'ana.moreira@empresa.com', team: 'Produto' },
  { id: '2', name: 'Bruno Carvalho Lima', email: 'bruno.lima@empresa.com', team: 'Engenharia' },
  { id: '3', name: 'Camila Nogueira Dias', email: 'camila.dias@empresa.com', team: 'Design' },
  { id: '4', name: 'Diego Ferreira Rocha', email: 'diego.rocha@empresa.com', team: 'Vendas' },
  { id: '5', name: 'Eduarda Prado Martins', email: 'eduarda.martins@empresa.com', team: 'Suporte' },
  { id: '6', name: 'Felipe Andrade Souza', email: 'felipe.souza@empresa.com', team: 'Financeiro' },
  { id: '7', name: 'Gabriela Tavares Pinto', email: 'gabriela.pinto@empresa.com', team: 'Produto' },
  { id: '8', name: 'Henrique Barbosa Alves', email: 'henrique.alves@empresa.com', team: 'Jurídico' },
];

const nameOf = (p: Person) => p.name;
const emailOf = (p: Person) => p.email;
const idOf = (p: Person) => p.id;

/**
 * Busca fake com latência — é o papel do consumidor real (HTTP), aqui simulado
 * para os cenários mostrarem o estado de carregamento de verdade.
 */
class FakeSearch {
  readonly results = signal<Person[]>([]);
  readonly isLoading = signal(false);
  private timer: ReturnType<typeof setTimeout> | null = null;

  run(term: string, delay = 400): void {
    if (this.timer) clearTimeout(this.timer);
    this.isLoading.set(true);
    const needle = term.trim().toLowerCase();
    this.timer = setTimeout(() => {
      this.results.set(
        PEOPLE.filter(
          (p) =>
            !needle ||
            p.name.toLowerCase().includes(needle) ||
            p.email.toLowerCase().includes(needle),
        ),
      );
      this.isLoading.set(false);
    }, delay);
  }
}

// autocomplete--autocomplete
@Component({
  selector: 'bdl-autocomplete-scenario',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BdlAutocomplete],
  template: `
    <div style="width:420px;padding:12px 48px">
      <label
        for="ac-basic"
        style="display:block;margin-bottom:8px;font:var(--bdl-font-LabelSmall);color:var(--bdl-content-primary)">
        Convidar pessoa
      </label>
      <bdl-autocomplete
        id="ac-basic"
        placeholder="Busque pelo nome ou e-mail"
        ariaLabel="Convidar pessoa"
        [options]="search.results()"
        [isLoading]="search.isLoading()"
        [optionLabel]="nameOf"
        [optionDescription]="emailOf"
        [optionValue]="emailOf"
        [optionKey]="idOf"
        (search)="search.run($event)"
        (optionSelect)="selected.set($event)" />
      <p style="margin-top:8px;font:var(--bdl-font-ParagraphXSmall);color:var(--bdl-content-secondary)">
        Escolhido: {{ selected()?.name ?? '—' }}
      </p>
    </div>
  `,
})
export class AutocompleteScenario {
  readonly search = new FakeSearch();
  readonly selected = signal<Person | null>(null);
  readonly nameOf = nameOf;
  readonly emailOf = emailOf;
  readonly idOf = idOf;
}

// autocomplete--autocomplete-min-chars
@Component({
  selector: 'bdl-autocomplete-min-chars-scenario',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BdlAutocomplete],
  template: `
    <div style="width:420px;padding:12px 48px">
      <!-- minChars=3: o campo não busca antes de valer a pena, e a lista
           explica o que falta em vez de dizer "nada encontrado". -->
      <bdl-autocomplete
        [minChars]="3"
        placeholder="Ao menos 3 letras"
        ariaLabel="Busca com mínimo de caracteres"
        hintText="Digite 3 letras ou mais."
        [options]="search.results()"
        [isLoading]="search.isLoading()"
        [optionLabel]="nameOf"
        [optionDescription]="emailOf"
        [optionKey]="idOf"
        (search)="search.run($event)" />
    </div>
  `,
})
export class AutocompleteMinCharsScenario {
  readonly search = new FakeSearch();
  readonly nameOf = nameOf;
  readonly emailOf = emailOf;
  readonly idOf = idOf;
}

// autocomplete--autocomplete-empty
@Component({
  selector: 'bdl-autocomplete-empty-scenario',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BdlAutocomplete],
  template: `
    <div style="width:420px;padding:12px 48px">
      <bdl-autocomplete
        placeholder="Nada será encontrado"
        ariaLabel="Busca sem resultado"
        emptyText="Ninguém encontrado — o convite pode ser enviado assim mesmo."
        [options]="[]"
        [optionLabel]="nameOf" />
    </div>
  `,
})
export class AutocompleteEmptyScenario {
  readonly nameOf = nameOf;
}

// autocomplete--autocomplete-custom-option
@Component({
  selector: 'bdl-autocomplete-custom-option-scenario',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BdlAutocomplete],
  template: `
    <div style="width:420px;padding:12px 48px">
      <!-- optionTemplate assume a linha inteira quando rótulo + descrição não
           bastam (avatar, tags, colunas). -->
      <ng-template #row let-person>
        <span style="display:flex;align-items:center;gap:8px">
          <span
            style="width:28px;height:28px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;background:var(--bdl-background-secondary);font:var(--bdl-font-LabelXSmall)">
            {{ person.name.charAt(0) }}
          </span>
          <span style="flex:1;font:var(--bdl-font-ParagraphMedium)">{{ person.name }}</span>
          <span style="font:var(--bdl-font-ParagraphXSmall);color:var(--bdl-content-secondary)">
            {{ person.team }}
          </span>
        </span>
      </ng-template>

      <bdl-autocomplete
        placeholder="Linha customizada"
        ariaLabel="Busca com linha customizada"
        [options]="search.results()"
        [isLoading]="search.isLoading()"
        [optionLabel]="nameOf"
        [optionValue]="emailOf"
        [optionKey]="idOf"
        [optionTemplate]="row"
        (search)="search.run($event)" />
    </div>
  `,
})
export class AutocompleteCustomOptionScenario {
  readonly search = new FakeSearch();
  readonly nameOf = nameOf;
  readonly emailOf = emailOf;
  readonly idOf = idOf;
}

// autocomplete--autocomplete-form-control
@Component({
  selector: 'bdl-autocomplete-form-control-scenario',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BdlAutocomplete, ReactiveFormsModule],
  template: `
    <div style="width:420px;padding:12px 48px">
      <bdl-autocomplete
        [formControl]="email"
        placeholder="E-mail"
        ariaLabel="E-mail"
        [options]="search.results()"
        [isLoading]="search.isLoading()"
        [optionLabel]="nameOf"
        [optionDescription]="emailOf"
        [optionValue]="emailOf"
        [optionKey]="idOf"
        (search)="search.run($event)" />
      <p style="margin-top:8px;font:var(--bdl-font-ParagraphXSmall);color:var(--bdl-content-secondary)">
        Valor do controle: {{ email.value || '—' }}
      </p>
    </div>
  `,
})
export class AutocompleteFormControlScenario {
  readonly email = new FormControl('', { nonNullable: true });
  readonly search = new FakeSearch();
  readonly nameOf = nameOf;
  readonly emailOf = emailOf;
  readonly idOf = idOf;
}

// autocomplete--autocomplete-states
@Component({
  selector: 'bdl-autocomplete-states-scenario',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BdlAutocomplete],
  template: `
    <div style="width:420px;padding:12px 48px;display:flex;flex-direction:column;gap:16px">
      <bdl-autocomplete placeholder="Padrão" ariaLabel="Padrão" [optionLabel]="nameOf" />
      <bdl-autocomplete placeholder="Erro" ariaLabel="Erro" error [optionLabel]="nameOf" />
      <bdl-autocomplete placeholder="Positivo" ariaLabel="Positivo" positive [optionLabel]="nameOf" />
      <bdl-autocomplete
        placeholder="Desabilitado"
        ariaLabel="Desabilitado"
        disabled
        [optionLabel]="nameOf" />
      <bdl-autocomplete
        placeholder="Carregando"
        ariaLabel="Carregando"
        isLoading
        [optionLabel]="nameOf" />
    </div>
  `,
})
export class AutocompleteStatesScenario {
  readonly nameOf = nameOf;
}
