import { ChangeDetectionStrategy, Component, ViewEncapsulation, signal } from '@angular/core';
import { ChipScroll, ChipItem } from '@epogram/bdl/chip-scroll';

/** Cenários do ChipScroll — barra de chips com seleção. */
@Component({
  selector: 'bdl-s-chip-scroll',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [ChipScroll],
  template: `<div style="padding:16px">
    <bdl-chip-scroll [chips]="chips" [selected]="selected()" (chipSelect)="selected.set($event)" />
  </div>`,
})
export class ChipScrollScenario {
  protected readonly chips: ChipItem[] = [
    { key: 'all', labelKey: 'Todos' },
    { key: 'vagas', icon: 'work', labelKey: 'Vagas' },
    { key: 'videos', icon: 'play_circle', labelKey: 'Vídeos' },
    { key: 'artigos', icon: 'article', labelKey: 'Artigos' },
    { key: 'cursos', icon: 'school', labelKey: 'Cursos' },
    { key: 'empresas', icon: 'business', labelKey: 'Empresas' },
  ];
  protected readonly selected = signal('all');
}
