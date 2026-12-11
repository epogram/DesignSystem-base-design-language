import { ChangeDetectionStrategy, Component, OnInit, ViewEncapsulation, inject, input, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Button } from '@epogram/bdl/button';
import { HtmlEditorDialog } from './html-editor-dialog.component';
import { HeCellData, HeTableData } from './html-editor.model';
import { nextId } from './html-editor.utils';
import { TranslateModule } from '@ngx-translate/core';
import { tr } from '@epogram/bdl';

export const DEFAULT_TABLE_DATA: HeTableData = {
  rows: 3,
  cols: 3,
  header: true,
  caption: false,
  width: '100%',
  borderWidth: '1',
  borderColor: '#c4c4c4',
  padding: '8',
  background: '',
  align: 'none',
};

/** Cor para o `<input type=color>`, que só aceita #rrggbb. */
export function toHexColor(value: string, fallback = '#000000'): string {
  const v = value.trim();
  if (/^#[0-9a-f]{6}$/i.test(v)) return v.toLowerCase();
  if (/^#[0-9a-f]{3}$/i.test(v)) return `#${v[1]}${v[1]}${v[2]}${v[2]}${v[3]}${v[3]}`.toLowerCase();
  const rgb = v.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
  if (rgb) return `#${[rgb[1], rgb[2], rgb[3]].map((n) => Number(n).toString(16).padStart(2, '0')).join('')}`;
  return fallback;
}

/** "Inserir tabela" (linhas e colunas) e "Propriedades da tabela" (bordas, fundo, largura, alinhamento). */
@Component({
  selector: 'bdl-he-table-dialog',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [TranslateModule, ReactiveFormsModule, HtmlEditorDialog, Button],
  template: `
    <bdl-he-dialog [title]="(mode() === 'insert' ? 'editor.insertTable' : 'editor.tableProperties2') | translate" (closeRequest)="cancelled.emit()">
      <form class="bdl-he-form" [formGroup]="form" (ngSubmit)="submit()" novalidate>
        @if (mode() === 'insert') {
          <div class="bdl-he-form__row">
            <div class="bdl-he-form__field">
              <label class="bdl-he-form__label" [for]="ids.rows">{{ 'editor.linhas' | translate }}</label>
              <input class="bdl-he-form__input" type="number" min="1" max="50" [id]="ids.rows" formControlName="rows" />
            </div>
            <div class="bdl-he-form__field">
              <label class="bdl-he-form__label" [for]="ids.cols">{{ 'editor.colunas' | translate }}</label>
              <input class="bdl-he-form__input" type="number" min="1" max="20" [id]="ids.cols" formControlName="cols" />
            </div>
          </div>
        }
        <label class="bdl-he-form__check">
          <input type="checkbox" formControlName="header" />
          {{ 'editor.primeiraLinhaComoCabecalho' | translate }}
        </label>
        <label class="bdl-he-form__check">
          <input type="checkbox" formControlName="caption" />
          {{ 'editor.legendaTituloTabela' | translate }}
        </label>
        <div class="bdl-he-form__row">
          <div class="bdl-he-form__field">
            <label class="bdl-he-form__label" [for]="ids.width">{{ 'editor.largura' | translate }}</label>
            <input class="bdl-he-form__input" type="text" [id]="ids.width" formControlName="width" />
          </div>
          <div class="bdl-he-form__field">
            <label class="bdl-he-form__label" [for]="ids.padding">{{ 'editor.espacoInterno' | translate }}</label>
            <input class="bdl-he-form__input" type="number" min="0" max="40" [id]="ids.padding" formControlName="padding" />
          </div>
        </div>
        <div class="bdl-he-form__row">
          <div class="bdl-he-form__field">
            <label class="bdl-he-form__label" [for]="ids.border">{{ 'editor.bordaSemBorda' | translate }}</label>
            <input class="bdl-he-form__input" type="number" min="0" max="10" [id]="ids.border" formControlName="borderWidth" />
          </div>
          <div class="bdl-he-form__field">
            <label class="bdl-he-form__label" [for]="ids.borderColor">{{ 'editor.corBorda' | translate }}</label>
            <input class="bdl-he-form__color" type="color" [id]="ids.borderColor" formControlName="borderColor" />
          </div>
        </div>
        <div class="bdl-he-form__row">
          <div class="bdl-he-form__field">
            <label class="bdl-he-form__label" [for]="ids.background">{{ 'editor.corFundo' | translate }}</label>
            <div class="bdl-he-form__color-row">
              <input class="bdl-he-form__color" type="color" [id]="ids.background" [value]="backgroundHex()" (input)="onBackground($event)" />
              <label class="bdl-he-form__check">
                <input type="checkbox" [checked]="!form.controls.background.value" (change)="clearBackground($event)" />
                {{ 'editor.semCor' | translate }}
              </label>
            </div>
          </div>
          <div class="bdl-he-form__field">
            <label class="bdl-he-form__label" [for]="ids.align">{{ 'editor.alinhamento' | translate }}</label>
            <select class="bdl-he-form__input" [id]="ids.align" formControlName="align">
              <option value="none">{{ 'common.none' | translate }}</option>
              <option value="left">{{ 'editor.esquerda' | translate }}</option>
              <option value="center">{{ 'editor.centralizada' | translate }}</option>
              <option value="right">{{ 'editor.direita' | translate }}</option>
            </select>
          </div>
        </div>
        <div class="bdl-he-form__footer">
          <span class="bdl-he-form__spacer"></span>
          <bdl-button kind="tertiary" size="compact" (buttonClick)="cancelled.emit()">{{ 'common.cancel' | translate }}</bdl-button>
          <bdl-button kind="primary" size="compact" type="submit">{{ (mode() === 'insert' ? 'editor.insert' : 'editor.save') | translate }}</bdl-button>
        </div>
      </form>
    </bdl-he-dialog>
  `,
})
export class HtmlEditorTableDialog implements OnInit {
  readonly mode = input<'insert' | 'props'>('insert');
  readonly data = input<HeTableData>(DEFAULT_TABLE_DATA);
  readonly submitted = output<HeTableData>();
  readonly cancelled = output<void>();

  protected readonly ids = {
    rows: nextId('he-tb-rows'),
    cols: nextId('he-tb-cols'),
    width: nextId('he-tb-width'),
    padding: nextId('he-tb-pad'),
    border: nextId('he-tb-border'),
    borderColor: nextId('he-tb-bcolor'),
    background: nextId('he-tb-bg'),
    align: nextId('he-tb-align'),
  };
  protected readonly form = inject(FormBuilder).nonNullable.group({
    rows: 3,
    cols: 3,
    header: true,
    caption: false,
    width: '100%',
    borderWidth: '1',
    borderColor: '#c4c4c4',
    padding: '8',
    background: '',
    align: 'none' as HeTableData['align'],
  });

  ngOnInit(): void {
    const data = this.data();
    this.form.setValue({ ...data, borderColor: toHexColor(data.borderColor, '#c4c4c4') });
  }

  protected backgroundHex(): string {
    return toHexColor(this.form.controls.background.value, '#ffffff');
  }

  protected onBackground(event: Event): void {
    this.form.controls.background.setValue((event.target as HTMLInputElement).value);
  }

  protected clearBackground(event: Event): void {
    const clear = (event.target as HTMLInputElement).checked;
    this.form.controls.background.setValue(clear ? '' : '#eff4fe');
  }

  protected submit(): void {
    const v = this.form.getRawValue();
    this.submitted.emit({
      ...v,
      rows: Math.min(50, Math.max(1, Math.round(Number(v.rows) || 1))),
      cols: Math.min(20, Math.max(1, Math.round(Number(v.cols) || 1))),
      borderWidth: String(Math.max(0, Number(v.borderWidth) || 0)),
      padding: String(Math.max(0, Number(v.padding) || 0)),
    });
  }
}

/** "Propriedades da célula": vale para todas as células selecionadas. */
@Component({
  selector: 'bdl-he-cell-dialog',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [TranslateModule, ReactiveFormsModule, HtmlEditorDialog, Button],
  template: `
    <bdl-he-dialog [title]="'editor.cellProperties' | translate" (closeRequest)="cancelled.emit()">
      <form class="bdl-he-form" [formGroup]="form" (ngSubmit)="submit()" novalidate>
        <div class="bdl-he-form__row">
          <div class="bdl-he-form__field">
            <label class="bdl-he-form__label" [for]="ids.width">Largura (px ou %)</label>
            <input class="bdl-he-form__input" type="text" [id]="ids.width" formControlName="width" />
          </div>
          <div class="bdl-he-form__field">
            <label class="bdl-he-form__label" [for]="ids.height">Altura (px)</label>
            <input class="bdl-he-form__input" type="text" [id]="ids.height" formControlName="height" />
          </div>
        </div>
        <div class="bdl-he-form__row">
          <div class="bdl-he-form__field">
            <label class="bdl-he-form__label" [for]="ids.background">Cor de fundo</label>
            <div class="bdl-he-form__color-row">
              <input class="bdl-he-form__color" type="color" [id]="ids.background" [value]="hex(form.controls.background.value, '#ffffff')" (input)="setColor('background', $event)" />
              <label class="bdl-he-form__check">
                <input type="checkbox" [checked]="!form.controls.background.value" (change)="clearColor('background', $event, '#eff4fe')" />
                Sem cor
              </label>
            </div>
          </div>
          <div class="bdl-he-form__field">
            <label class="bdl-he-form__label" [for]="ids.border">Cor da borda</label>
            <div class="bdl-he-form__color-row">
              <input class="bdl-he-form__color" type="color" [id]="ids.border" [value]="hex(form.controls.borderColor.value, '#c4c4c4')" (input)="setColor('borderColor', $event)" />
              <label class="bdl-he-form__check">
                <input type="checkbox" [checked]="!form.controls.borderColor.value" (change)="clearColor('borderColor', $event, '#c4c4c4')" />
                Manter
              </label>
            </div>
          </div>
        </div>
        <div class="bdl-he-form__row">
          <div class="bdl-he-form__field">
            <label class="bdl-he-form__label" [for]="ids.hAlign">Alinhamento horizontal</label>
            <select class="bdl-he-form__input" [id]="ids.hAlign" formControlName="hAlign">
              <option value="">Padrão</option>
              <option value="left">Esquerda</option>
              <option value="center">Centro</option>
              <option value="right">Direita</option>
              <option value="justify">Justificado</option>
            </select>
          </div>
          <div class="bdl-he-form__field">
            <label class="bdl-he-form__label" [for]="ids.vAlign">Alinhamento vertical</label>
            <select class="bdl-he-form__input" [id]="ids.vAlign" formControlName="vAlign">
              <option value="">Padrão</option>
              <option value="top">Topo</option>
              <option value="middle">Meio</option>
              <option value="bottom">Base</option>
            </select>
          </div>
        </div>
        <label class="bdl-he-form__check">
          <input type="checkbox" formControlName="header" />
          Célula de cabeçalho (th)
        </label>
        <div class="bdl-he-form__footer">
          <span class="bdl-he-form__spacer"></span>
          <bdl-button kind="tertiary" size="compact" (buttonClick)="cancelled.emit()">Cancelar</bdl-button>
          <bdl-button kind="primary" size="compact" type="submit">Salvar</bdl-button>
        </div>
      </form>
    </bdl-he-dialog>
  `,
})
export class HtmlEditorCellDialog implements OnInit {
  readonly data = input.required<HeCellData>();
  readonly submitted = output<HeCellData>();
  readonly cancelled = output<void>();

  protected readonly ids = {
    width: nextId('he-cell-w'),
    height: nextId('he-cell-h'),
    background: nextId('he-cell-bg'),
    border: nextId('he-cell-border'),
    hAlign: nextId('he-cell-ha'),
    vAlign: nextId('he-cell-va'),
  };
  protected readonly form = inject(FormBuilder).nonNullable.group({
    width: '',
    height: '',
    background: '',
    borderColor: '',
    hAlign: '' as HeCellData['hAlign'],
    vAlign: '' as HeCellData['vAlign'],
    header: false,
  });

  ngOnInit(): void {
    this.form.setValue({ ...this.data() });
  }

  protected hex(value: string, fallback: string): string {
    return toHexColor(value, fallback);
  }

  protected setColor(control: 'background' | 'borderColor', event: Event): void {
    this.form.controls[control].setValue((event.target as HTMLInputElement).value);
  }

  protected clearColor(control: 'background' | 'borderColor', event: Event, fallback: string): void {
    this.form.controls[control].setValue((event.target as HTMLInputElement).checked ? '' : fallback);
  }

  protected submit(): void {
    this.submitted.emit(this.form.getRawValue());
  }
}
