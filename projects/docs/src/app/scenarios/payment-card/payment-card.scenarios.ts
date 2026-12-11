import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BdlPaymentCard, BdlStatefulPaymentCard } from '@epogram/bdl/payment-card';

// payment-card--payment-card
@Component({
  selector: 'bdl-pc-scenario',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BdlPaymentCard],
  template: `
    <div style="padding:16px;display:flex;flex-direction:column;gap:16px;max-width:400px">
      <bdl-payment-card value="378282246310005" />
      <bdl-payment-card value="36259600000004" />
      <bdl-payment-card value="6011111111111117" />
      <bdl-payment-card value="6550000000000001" />
      <bdl-payment-card value="3530111333300000" />
      <bdl-payment-card value="6304000000000000" />
      <bdl-payment-card value="5555555555554444" />
      <bdl-payment-card value="6246729687894613" />
      <bdl-payment-card value="4111111111111111" />
      <bdl-payment-card value="153342103478161" />
    </div>
  `,
})
export class PaymentCardScenario {}

// payment-card--stateful-payment-card
@Component({
  selector: 'bdl-pc-stateful-scenario',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BdlStatefulPaymentCard],
  template: `
    <div style="padding:16px;max-width:400px">
      <bdl-stateful-payment-card />
    </div>
  `,
})
export class StatefulPaymentCardScenario {}
