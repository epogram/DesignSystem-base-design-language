import { ChangeDetectionStrategy, Component, ViewEncapsulation, signal, viewChild } from '@angular/core';
import { Button } from '@epogram/bdl/button';
import { BdlInput } from '@epogram/bdl/input';
import {
  BdlModal,
  BdlModalHeader,
  BdlModalBody,
  BdlModalFooter,
  BdlModalButton,
} from '@epogram/bdl/modal';
import { type Option, type SelectOptions, Select } from '@epogram/bdl/select';

/** Paleta padrão das stories (labelKey="id", valueKey="color"). */
const COLORS: Option[] = [
  { id: 'AliceBlue', color: '#F0F8FF' },
  { id: 'AntiqueWhite', color: '#FAEBD7' },
  { id: 'Aqua', color: '#00FFFF' },
  { id: 'Aquamarine', color: '#7FFFD4' },
  { id: 'Azure', color: '#F0FFFF' },
  { id: 'Beige', color: '#F5F5DC' },
];

const base = {
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
};

// select.scenario.tsx — stateful + loading + single + multi (com/sem disabled).
@Component({
  ...base,
  imports: [Select],
  selector: 'bdl-s-select',
  template: `
    <bdl-select [options]="opts" ariaLabel="Select a color" labelKey="id" valueKey="color" /><br />
    <bdl-select [options]="opts" labelKey="id" valueKey="color" [disabled]="true" /><br />
    <bdl-select [options]="opts" labelKey="id" valueKey="color" [isLoading]="true" /><br />
    <bdl-select [options]="opts" labelKey="id" valueKey="color" [isLoading]="true" [disabled]="true" /><br />
    <bdl-select [options]="opts" labelKey="id" valueKey="color" [value]="aqua" /><br />
    <bdl-select [options]="opts" labelKey="id" valueKey="color" [value]="aqua" [disabled]="true" /><br />
    <bdl-select [options]="opts" labelKey="id" valueKey="color" [multi]="true" [value]="aqua" /><br />
    <bdl-select [options]="opts" labelKey="id" valueKey="color" [multi]="true" [value]="aqua" [disabled]="true" />
  `,
})
export class SelectScenario {
  protected readonly opts = COLORS;
  protected readonly aqua: Option[] = [{ color: '#00FFFF' }];
}

// select-sizes.scenario.tsx — mini/compact/default/large.
@Component({
  ...base,
  imports: [Select],
  selector: 'bdl-s-select-sizes',
  template: `
    <bdl-select [options]="opts" labelKey="id" valueKey="color" placeholder="Select a color" size="mini" /><br />
    <bdl-select [options]="opts" labelKey="id" valueKey="color" placeholder="Select a color" size="compact" /><br />
    <bdl-select [options]="opts" labelKey="id" valueKey="color" placeholder="Select a color" size="default" /><br />
    <bdl-select [options]="opts" labelKey="id" valueKey="color" placeholder="Select a color" size="large" />
  `,
})
export class SelectSizesScenario {
  protected readonly opts = COLORS;
}

// select-sizes-selected-value.scenario.tsx — 4 sizes com valor, width 400.
@Component({
  ...base,
  imports: [Select],
  selector: 'bdl-s-select-sizes-value',
  template: `
    <div style="width:400px">
      <bdl-select [options]="opts" labelKey="id" valueKey="color" [value]="val" size="mini" /><br />
      <bdl-select [options]="opts" labelKey="id" valueKey="color" [value]="val" size="compact" /><br />
      <bdl-select [options]="opts" labelKey="id" valueKey="color" [value]="val" size="default" /><br />
      <bdl-select [options]="opts" labelKey="id" valueKey="color" [value]="val" size="large" />
    </div>
  `,
})
export class SelectSizesValueScenario {
  protected readonly opts = COLORS;
  protected readonly val: Option[] = [{ color: '#F0FFFF' }];
}

// select-states.scenario.tsx — default / focused / positive / error / disabled.
@Component({
  ...base,
  imports: [Select],
  selector: 'bdl-s-select-states',
  template: `
    <bdl-select [options]="opts" labelKey="id" valueKey="color" placeholder="Select a color" /><br />
    <bdl-select [options]="opts" labelKey="id" valueKey="color" placeholder="Select a color" [autoFocus]="true" /><br />
    <bdl-select [options]="opts" labelKey="id" valueKey="color" placeholder="Select a color" [positive]="true" /><br />
    <bdl-select [options]="opts" labelKey="id" valueKey="color" placeholder="Select a color" [error]="true" /><br />
    <bdl-select [options]="opts" labelKey="id" valueKey="color" placeholder="Select a color" [disabled]="true" />
  `,
})
export class SelectStatesScenario {
  protected readonly opts = COLORS;
}

// select-open.scenario.tsx — startOpen (dois selects abertos).
@Component({
  ...base,
  imports: [Select],
  selector: 'bdl-s-select-open',
  template: `
    <div>
      <bdl-select [options]="o" [startOpen]="true" />
      <div style="overflow:auto;margin-top:200px;height:100%">
        <bdl-select [options]="o" [startOpen]="true" />
      </div>
    </div>
  `,
})
export class SelectOpenScenario {
  protected readonly o: Option[] = [
    { id: 'a', label: 'hey!' },
    { id: 'b', label: 'are you listening?' },
    { id: 'c', label: 'look at me!' },
  ];
}

// select-search-single.scenario.tsx — type=search, opção disabled.
@Component({
  ...base,
  imports: [Select],
  selector: 'bdl-s-select-search-single',
  template: `
    <bdl-select [options]="opts" labelKey="id" valueKey="color" type="search" placeholder="Start searching" />
  `,
})
export class SelectSearchSingleScenario {
  protected readonly opts: Option[] = [
    { id: 'AliceBlue', color: '#F0F8FF' },
    { id: 'AntiqueWhite', color: '#FAEBD7', disabled: true },
    { id: 'Aqua', color: '#00FFFF' },
    { id: 'Aquamarine', color: '#7FFFD4' },
    { id: 'Azure', color: '#F0FFFF' },
    { id: 'Beige', color: '#F5F5DC' },
  ];
}

// select-search-multi.scenario.tsx — multi + search, closeOnSelect=false.
@Component({
  ...base,
  imports: [Select],
  selector: 'bdl-s-select-search-multi',
  template: `
    <bdl-select
      [options]="opts"
      labelKey="id"
      valueKey="color"
      type="search"
      [multi]="true"
      [closeOnSelect]="false"
    />
  `,
})
export class SelectSearchMultiScenario {
  protected readonly opts: Option[] = [
    ...COLORS,
    { id: 'DarkBlue', color: '#00008B' },
    { id: 'DarkCyan', color: '#008B8B' },
  ];
}

// select-creatable.scenario.tsx
@Component({
  ...base,
  imports: [Select],
  selector: 'bdl-s-select-creatable',
  template: `
    <bdl-select [options]="opts" labelKey="label" valueKey="id" [creatable]="true" [closeOnSelect]="false" />
  `,
})
export class SelectCreatableScenario {
  protected readonly opts: Option[] = [
    { id: 'Portland', label: 'Portland' },
    { id: 'NYC', label: 'New York City' },
    { id: 'LosAngeles', label: 'Los Angeles' },
    { id: 'Boston', label: 'Boston' },
    { id: 'Atlanta', label: 'Atlanta' },
    { id: 'SanFrancisco', label: 'San Francisco' },
  ];
}

// select-creatable-multi.scenario.tsx
@Component({
  ...base,
  imports: [Select],
  selector: 'bdl-s-select-creatable-multi',
  template: `
    <bdl-select [options]="opts" labelKey="label" valueKey="id" [creatable]="true" [multi]="true" [closeOnSelect]="false" />
  `,
})
export class SelectCreatableMultiScenario {
  protected readonly opts: Option[] = [{ id: 'Portland', label: 'Portland' }];
}

// select-many-options.scenario.tsx — lista longa (original virtualiza com react-window).
@Component({
  ...base,
  imports: [Select],
  selector: 'bdl-s-select-many',
  template: `<bdl-select [options]="opts" />`,
})
export class SelectManyOptionsScenario {
  protected readonly opts: Option[] = Array.from({ length: 1000 }, (_, i) => ({
    id: `${i}`,
    label: `Option ${i + 1}`,
  }));
}

// select-option-group.scenario.tsx — grupos (__ungrouped + Blueish + Whiteish).
@Component({
  ...base,
  imports: [Select],
  selector: 'bdl-s-select-option-group',
  template: `<bdl-select [options]="groups" labelKey="id" valueKey="color" />`,
})
export class SelectOptionGroupScenario {
  protected readonly groups: SelectOptions = {
    __ungrouped: [{ id: 'Black', color: '#000000' }],
    Blueish: [
      { id: 'AliceBlue', color: '#F0F8FF' },
      { id: 'Aqua', color: '#00FFFF' },
      { id: 'Aquamarine', color: '#7FFFD4' },
    ],
    Whiteish: [
      { id: 'AntiqueWhite', color: '#FAEBD7' },
      { id: 'Azure', color: '#F0FFFF' },
      { id: 'Beige', color: '#F5F5DC' },
    ],
  };
}

// select-highlight.scenario.tsx — valor controlado (Beige).
@Component({
  ...base,
  imports: [Select],
  selector: 'bdl-s-select-highlight',
  template: `<bdl-select [options]="opts" labelKey="id" valueKey="color" [value]="val" />`,
})
export class SelectHighlightScenario {
  protected readonly opts = COLORS;
  protected readonly val: Option[] = [{ id: 'Beige', color: '#F5F5DC' }];
}

// select-async-options.scenario.tsx — busca assíncrona (resultados após onInputChange).
@Component({
  ...base,
  imports: [Select],
  selector: 'bdl-s-select-async',
  template: `
    <bdl-select
      [options]="results()"
      type="search"
      (inputChange)="onSearch($event)"
    />
  `,
})
export class SelectAsyncScenario {
  private readonly all: Option[] = [
    { label: 'AliceBlue', id: '#F0F8FF' },
    { label: 'AntiqueWhite', id: '#FAEBD7' },
    { label: 'Aqua', id: '#00FFFF' },
    { label: 'Aquamarine', id: '#7FFFD4' },
    { label: 'Azure', id: '#F0FFFF' },
    { label: 'Beige', id: '#F5F5DC' },
  ];
  protected readonly results = signal<Option[]>([]);
  protected onSearch(q: string): void {
    this.results.set([]);
    setTimeout(() =>
      this.results.set(
        this.all.filter((c) => String(c['label']).toLowerCase().includes(q.toLowerCase())),
      ),
    );
  }
}

// select-disable-href-anchor.scenario.tsx — itens com href NÃO viram <a>.
@Component({
  ...base,
  imports: [Select],
  selector: 'bdl-s-select-href',
  template: `<bdl-select [options]="o" [startOpen]="true" />`,
})
export class SelectDisableHrefScenario {
  protected readonly o: Option[] = [
    { id: 'a', label: 'hey!', href: 'https://baseweb.design' },
    { id: 'b', label: 'are you listening?', href: 'https://baseweb.design' },
    { id: 'c', label: 'look at me!', href: 'https://baseweb.design' },
  ];
}

// select-in-flex-container.scenario.tsx — grid 3 colunas (stateful/single/multi).
@Component({
  ...base,
  imports: [Select],
  selector: 'bdl-s-select-flex',
  template: `
    <div style="display:grid;grid-template-columns:repeat(3,1fr)">
      <div style="display:flex;align-items:center;justify-content:center">
        <bdl-select [options]="opts" labelKey="id" valueKey="color" />
      </div>
      <div style="display:flex;align-items:center;justify-content:center">
        <bdl-select [options]="opts" labelKey="id" valueKey="color" [value]="aqua" />
      </div>
      <div style="display:flex;align-items:center;justify-content:center">
        <bdl-select [options]="opts" labelKey="id" valueKey="color" [multi]="true" [value]="aqua" />
      </div>
    </div>
  `,
})
export class SelectInFlexScenario {
  protected readonly opts = COLORS;
  protected readonly aqua: Option[] = [{ color: '#00FFFF' }];
}

// select-rtl.scenario.tsx — direção rtl.
@Component({
  ...base,
  imports: [Select],
  selector: 'bdl-s-select-rtl',
  template: `
    <div dir="rtl">
      <bdl-select dir="rtl" [options]="opts" labelKey="id" valueKey="color" /><br />
      <bdl-select dir="rtl" [options]="opts" labelKey="id" valueKey="color" [value]="aqua" /><br />
      <bdl-select dir="rtl" [options]="opts" labelKey="id" valueKey="color" [multi]="true" [value]="aqua" />
    </div>
  `,
})
export class SelectRtlScenario {
  protected readonly opts = COLORS;
  protected readonly aqua: Option[] = [{ color: '#00FFFF' }];
}

// select-icon-overrides.scenario.tsx — aproximação (overrides de ícone = API React).
@Component({
  ...base,
  imports: [Select],
  selector: 'bdl-s-select-icon-overrides',
  template: `
    <bdl-select [options]="opts" labelKey="id" valueKey="color" type="search" />
    <bdl-select [options]="opts" labelKey="id" valueKey="color" />
    <bdl-select [options]="opts" labelKey="id" valueKey="color" />
    <bdl-select [options]="opts" labelKey="id" valueKey="color" [value]="first" />
    <bdl-select [options]="opts" labelKey="id" valueKey="color" [value]="first" />
  `,
})
export class SelectIconOverridesScenario {
  protected readonly opts = COLORS;
  protected readonly first: Option[] = [COLORS[0]];
}

// select-search-single-fontsize.scenario.tsx — fonte grande (override 28px) + valor.
@Component({
  ...base,
  imports: [Select],
  selector: 'bdl-s-select-search-fontsize',
  styles: [
    `bdl-s-select-search-fontsize .bdl-select__input,
     bdl-s-select-search-fontsize .bdl-select__single {
       font-size: 28px; font-weight: 500; line-height: 38px;
     }`,
  ],
  template: `
    <bdl-select
      [options]="opts"
      labelKey="name"
      valueKey="id"
      type="search"
      [clearable]="false"
      [value]="val"
    />
  `,
})
export class SelectSearchFontsizeScenario {
  protected readonly opts: Option[] = [
    { id: 'la', name: 'Los Angeles' },
    { id: 'sf', name: 'San Francisco' },
    { id: 'ny', name: 'New York City' },
  ];
  protected readonly val: Option[] = [{ id: 'la', name: 'Los Angeles' }];
}

// select-maintains-input-value.scenario.tsx — 4 selects rotulados.
@Component({
  ...base,
  imports: [Select],
  selector: 'bdl-s-select-maintains',
  template: `
    <div id="maintain-after-blur">maintain after blur<bdl-select [options]="opts" labelKey="id" valueKey="color" /></div>
    <div id="maintain-after-close">maintain after close<bdl-select [options]="opts" labelKey="id" valueKey="color" /></div>
    <div id="maintain-after-select">maintain after select<bdl-select [options]="opts" labelKey="id" valueKey="color" /></div>
    <div id="maintain-after-all">maintain after all<bdl-select [options]="opts" labelKey="id" valueKey="color" /></div>
  `,
})
export class SelectMaintainsScenario {
  protected readonly opts = COLORS;
}

// select-backspace-behavior.scenario.tsx — 2 selects rotulados.
@Component({
  ...base,
  imports: [Select],
  selector: 'bdl-s-select-backspace',
  template: `
    <div id="backspace-behavior">backspace behavior<bdl-select [options]="opts" labelKey="id" valueKey="color" /></div>
    <div id="backspace-clears-input-value">backspace clears input value<bdl-select [options]="opts" labelKey="id" valueKey="color" /></div>
  `,
})
export class SelectBackspaceScenario {
  protected readonly opts = COLORS;
}

// select-in-modal.scenario.tsx
@Component({
  ...base,
  imports: [Select, Button, BdlModal, BdlModalHeader, BdlModalBody, BdlModalFooter, BdlModalButton],
  selector: 'bdl-s-select-in-modal',
  template: `
    <bdl-button (click)="open.set(true)">Open Modal</bdl-button>
    <bdl-modal [isOpen]="open()" (modalClose)="open.set(false)">
      <bdl-modal-header>Hello world</bdl-modal-header>
      <bdl-modal-body>
        <bdl-select
          [options]="opts"
          labelKey="id"
          valueKey="color"
          ariaLabel="Color"
        />
      </bdl-modal-body>
      <bdl-modal-footer>
        <bdl-modal-button (buttonClick)="open.set(false)">Cancel</bdl-modal-button>
        <bdl-modal-button (buttonClick)="open.set(false)">Okay</bdl-modal-button>
      </bdl-modal-footer>
    </bdl-modal>
  `,
})
export class SelectInModalScenario {
  protected readonly opts = COLORS;
  protected readonly open = signal(false);
}

// select-input-ref.scenario.tsx — focus the select via viewChild
@Component({
  ...base,
  imports: [Select, Button],
  selector: 'bdl-s-select-input-ref',
  template: `
    <div style="width:360px">
      <bdl-button (click)="focusSelect()">focus</bdl-button>
      <bdl-select #inputRefSelect [options]="opts" ariaLabel="Select fruit" [value]="value()" (changed)="value.set($event)" />
    </div>
  `,
})
export class SelectInputRefScenario {
  protected readonly opts: Option[] = [
    { id: 'a', label: 'apples' },
    { id: 'b', label: 'bananas' },
    { id: 'c', label: 'dragon fruit' },
  ];
  protected readonly value = signal<Option[]>([]);
  private readonly selectRef = viewChild.required<Select>('inputRefSelect');
  protected focusSelect(): void {
    this.selectRef().focus();
  }
}

// select-controlref-set-dropdown-open.scenario.tsx
@Component({
  ...base,
  imports: [Select, Button],
  selector: 'bdl-s-select-ctrl-open',
  template: `
    <div style="width:360px">
      <div style="display:flex;justify-content:space-between;margin-bottom:20px">
        <bdl-button id="open" (click)="openDropdown()">Open Dropdown</bdl-button>
        <bdl-button id="close" (click)="closeDropdown()">Close Dropdown</bdl-button>
      </div>
      <bdl-select #ctrlOpenSelect [options]="opts" ariaLabel="Select fruit" [value]="value()" (changed)="value.set($event)" />
    </div>
  `,
})
export class SelectCtrlOpenScenario {
  protected readonly opts: Option[] = [
    { id: 'a', label: 'apples' },
    { id: 'b', label: 'bananas' },
    { id: 'c', label: 'dragon fruit' },
  ];
  protected readonly value = signal<Option[]>([]);
  private readonly selectRef = viewChild.required<Select>('ctrlOpenSelect');
  protected openDropdown(): void { this.selectRef().setDropdownOpen(true); }
  protected closeDropdown(): void { this.selectRef().setDropdownOpen(false); }
}

// select-controlref-set-input-value.scenario.tsx
@Component({
  ...base,
  imports: [Select, Button, BdlInput],
  selector: 'bdl-s-select-ctrl-input',
  template: `
    <div style="width:360px">
      <div style="display:flex;justify-content:space-between;margin-bottom:20px">
        <bdl-input [value]="inputText()" (valueChange)="inputText.set($event)" id="inputValue" ariaLabel="Input value" />
        <bdl-button id="setInputValueBtn" (click)="setInputValue()" style="min-width:105px;margin-left:20px">Set value</bdl-button>
      </div>
      <bdl-select #ctrlInputSelect [options]="opts" type="search" ariaLabel="Select fruit" [value]="value()" (changed)="value.set($event)" />
    </div>
  `,
})
export class SelectCtrlInputScenario {
  protected readonly opts: Option[] = [
    { id: 'a', label: 'apples' },
    { id: 'b', label: 'bananas' },
    { id: 'c', label: 'dragon fruit' },
  ];
  protected readonly value = signal<Option[]>([]);
  protected readonly inputText = signal('apples');
  private readonly selectRef = viewChild.required<Select>('ctrlInputSelect');
  protected setInputValue(): void { this.selectRef().setInputValue(this.inputText()); }
}

// select-calls-provided-blur.scenario.tsx
@Component({
  ...base,
  imports: [Select],
  selector: 'bdl-s-select-blur',
  template: `
    <bdl-select
      [options]="opts"
      ariaLabel="Select option"
      [closeOnSelect]="false"
      (blurred)="blurCount.set(blurCount() + 1)"
    />
    <button>focus target</button>
    <p>{{ blurCount() }}</p>
  `,
})
export class SelectCallsBlurScenario {
  protected readonly opts: Option[] = [
    { id: 'a', label: 'hey!' },
    { id: 'b', label: 'are you listening?' },
    { id: 'c', label: 'look at me!' },
  ];
  protected readonly blurCount = signal(0);
}

// select-click-maintains-focus.scenario.tsx
@Component({
  ...base,
  imports: [Select],
  selector: 'bdl-s-select-click-focus',
  template: `
    <button>before</button>
    <bdl-select [options]="opts" ariaLabel="Select option" />
    <button>after</button>
  `,
})
export class SelectClickFocusScenario {
  protected readonly opts: Option[] = [
    { id: 'a', label: 'hey!' },
    { id: 'b', label: 'are you listening?' },
    { id: 'c', label: 'look at me!' },
  ];
}

// select-click-triggers-blur.scenario.tsx
@Component({
  ...base,
  imports: [Select],
  selector: 'bdl-s-select-click-blur',
  template: `
    <button data-test-id="button" (click)="showSelect.set(true)">Show Select</button>
    @if (showSelect()) {
      <bdl-select
        autoFocus
        [options]="opts"
        ariaLabel="Select color"
        placeholder="Select color"
        [value]="value()"
        (changed)="value.set($event)"
        (blurred)="showSelect.set(false)"
      />
    }
  `,
})
export class SelectClickBlurScenario {
  protected readonly opts: Option[] = [
    { label: 'AliceBlue', id: '#F0F8FF' },
    { label: 'AntiqueWhite', id: '#FAEBD7' },
    { label: 'Aqua', id: '#00FFFF' },
    { label: 'Aquamarine', id: '#7FFFD4' },
    { label: 'Azure', id: '#F0FFFF' },
    { label: 'Beige', id: '#F5F5DC' },
  ];
  protected readonly showSelect = signal(false);
  protected readonly value = signal<Option[]>([]);
}

// select-unmount-blur.scenario.tsx
@Component({
  ...base,
  imports: [Select],
  selector: 'bdl-s-select-unmount',
  template: `
    <p>value selected: {{ value().length ? value()[0]['id'] : 'none' }}</p>
    @if (showSelect()) {
      <div data-testid="select-container">
        <bdl-select
          [options]="opts"
          labelKey="id"
          valueKey="color"
          ariaLabel="Select color"
          [value]="value()"
          (changed)="value.set($event); showSelect.set(false)"
          (blurred)="showSelect.set(false)"
        />
      </div>
    } @else {
      <button (click)="showSelect.set(true)">click to show select</button>
    }
  `,
})
export class SelectUnmountScenario {
  protected readonly opts = COLORS;
  protected readonly showSelect = signal(false);
  protected readonly value = signal<Option[]>([]);
}

// select-overridden-icon-container.scenario.tsx — approximation (no React override API)
@Component({
  ...base,
  imports: [Select],
  selector: 'bdl-s-select-icon-container',
  template: `
    <div>
      <bdl-select
        type="search"
        [options]="opts"
        ariaLabel="Select color"
        [value]="value()"
        (changed)="value.set($event)"
      />
      <p>custom element click count <span data-testId="click-count">{{ count() }}</span></p>
    </div>
  `,
})
export class SelectOverriddenIconScenario {
  protected readonly opts: Option[] = [
    { label: 'AliceBlue', id: '#F0F8FF' },
    { label: 'AntiqueWhite', id: '#FAEBD7' },
    { label: 'Aqua', id: '#00FFFF' },
    { label: 'Aquamarine', id: '#7FFFD4' },
    { label: 'Azure', id: '#F0FFFF' },
    { label: 'Beige', id: '#F5F5DC' },
  ];
  protected readonly value = signal<Option[]>([]);
  protected readonly count = signal(0);
}

// select-overridden-menu.scenario.tsx — approximation (no React stateReducer override)
@Component({
  ...base,
  imports: [Select],
  selector: 'bdl-s-select-menu-override',
  template: `
    <bdl-select
      type="search"
      multi
      [closeOnSelect]="false"
      [options]="opts"
      labelKey="id"
      valueKey="color"
      ariaLabel="Select colors"
    />
  `,
})
export class SelectOverriddenMenuScenario {
  protected readonly opts = [
    ...COLORS,
    { id: 'DarkBlue', color: '#00008B' },
    { id: 'DarkCyan', color: '#008B8B' },
  ];
}
