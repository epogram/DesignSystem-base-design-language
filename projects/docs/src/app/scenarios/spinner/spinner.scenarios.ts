import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { Spinner } from '@epogram/bdl/spinner';

/** Scenario portada de `src/spinner/__tests__/spinner.scenario.tsx` — 18 spinners. */
@Component({
  selector: 'bdl-s-spinner',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [Spinner],
  // Espaçamento entre os spinners empilhados (o original os renderiza em fluxo de bloco).
  styles: `bdl-s-spinner bdl-spinner { margin: 6px 0; }`,
  template: `
    <bdl-spinner />

    <bdl-spinner size="small" />
    <bdl-spinner size="medium" />
    <bdl-spinner size="large" />

    <bdl-spinner size="20px" />
    <bdl-spinner size="40px" />
    <bdl-spinner size="60px" />

    <bdl-spinner borderWidth="small" [size]="60" />
    <bdl-spinner borderWidth="medium" [size]="60" />
    <bdl-spinner borderWidth="large" [size]="60" />

    <bdl-spinner [borderWidth]="20" size="small" />
    <bdl-spinner [borderWidth]="20" size="medium" />
    <bdl-spinner [borderWidth]="20" size="large" />

    <bdl-spinner borderWidth="scale300" size="scale1000" />
    <bdl-spinner borderWidth="scale200" size="scale900" />
    <bdl-spinner borderWidth="scale100" size="scale700" />

    <bdl-spinner color="var(--bdl-negative)" />
    <bdl-spinner color="green" />
  `,
})
export class SpinnerScenario {}
