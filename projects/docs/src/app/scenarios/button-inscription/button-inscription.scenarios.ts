import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { ButtonInscription } from '@epogram/bdl/button-inscription';

/** Cenários do ButtonInscription — Inscrever-se / Inscrito. */
@Component({
  selector: 'bdl-s-button-inscription',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [ButtonInscription],
  template: `<div style="display:flex;gap:12px;align-items:center;padding:16px">
    <bdl-button-inscription [subscribed]="false" />
    <bdl-button-inscription [subscribed]="true" />
  </div>`,
})
export class ButtonInscriptionScenario {}
