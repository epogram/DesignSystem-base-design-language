import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { Button } from '@epogram/bdl/button';
import {
  BdlCard,
  BdlCardThumbnail,
  BdlCardTitle,
  BdlCardBody,
  BdlCardAction,
} from '@epogram/bdl/card';
import { Link } from '@epogram/bdl/link';

const IMG = 'assets/bdl/adorable.png';
const LOREM =
  'Proin ut dui sed metus pharetra hend rerit vel non mi. Nulla ornare faucibus ex, non facilisis nisl. Maecenas aliquet mauris ut tempus cursus. Etiam semper luctus sem ac blandit.';

// card.scenario.tsx — thumbnail + title + body + action (botão).
@Component({
  selector: 'bdl-s-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlCard, BdlCardThumbnail, BdlCardTitle, BdlCardBody, BdlCardAction, Button],
  template: `<div style="width:328px">
    <bdl-card>
      <img bdlCardThumbnail src="${IMG}" alt="my-image" />
      <h1 bdlCardTitle>Card Title Entry</h1>
      <div bdlCardBody>Card text</div>
      <div bdlCardAction><bdl-button style="width:100%">Button Label</bdl-button></div>
    </bdl-card>
  </div>`,
})
export class CardScenario {}

// card-text-only.scenario.tsx — só body.
@Component({
  selector: 'bdl-s-card-text-only',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlCard, BdlCardBody],
  template: `<div style="width:328px"><bdl-card><div bdlCardBody>${LOREM}</div></bdl-card></div>`,
})
export class CardTextOnlyScenario {}

// card-image-object.scenario.tsx — headerImage + title + body.
@Component({
  selector: 'bdl-s-card-image-object',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlCard, BdlCardBody],
  template: `<div style="width:328px">
    <bdl-card headerImage="${IMG}" headerAlt="Card Alt Entry" title="Card Title Entry">
      <div bdlCardBody>${LOREM}</div>
    </bdl-card>
  </div>`,
})
export class CardImageObjectScenario {}

// card-image-link.scenario.tsx — headerImage + title + body + action (link).
@Component({
  selector: 'bdl-s-card-image-link',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlCard, BdlCardBody, BdlCardAction, Link],
  template: `<div style="width:328px">
    <bdl-card headerImage="${IMG}" title="Card Title Entry">
      <div bdlCardBody>${LOREM}</div>
      <div bdlCardAction><a bdlLink href="#">Link to a Place</a></div>
    </bdl-card>
  </div>`,
})
export class CardImageLinkScenario {}

// card-header-level.scenario.tsx — aproximação (Title sempre H1; LevelContext é React).
@Component({
  selector: 'bdl-s-card-header-level',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlCard, BdlCardBody],
  template: `<div style="width:328px">
    <bdl-card headerImage="${IMG}" title="Card Title Should be H3">
      <div bdlCardBody>${LOREM}</div>
    </bdl-card>
  </div>`,
})
export class CardHeaderLevelScenario {}
