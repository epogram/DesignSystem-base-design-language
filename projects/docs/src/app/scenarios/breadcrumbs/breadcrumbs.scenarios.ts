import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { BdlBreadcrumbs } from '@epogram/bdl/breadcrumbs';
import { Link } from '@epogram/bdl/link';

/** Scenarios portadas de `src/breadcrumbs/__tests__/*.scenario.tsx`. */

// breadcrumbs.scenario.tsx — 2 links + span (chevron entre os itens).
@Component({
  selector: 'bdl-s-breadcrumbs',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlBreadcrumbs, Link],
  template: `<bdl-breadcrumbs>
    <li><a bdlLink href="#">Parent Page</a></li>
    <li><a bdlLink href="#">Sub-Parent Page</a></li>
    <li><span>Current Page</span></li>
  </bdl-breadcrumbs>`,
})
export class BreadcrumbsScenario {}

// breadcrumbs-trailing.scenario.tsx — showTrailingSeparator (chevron após o último).
@Component({
  selector: 'bdl-s-breadcrumbs-trailing',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlBreadcrumbs, Link],
  template: `<bdl-breadcrumbs showTrailingSeparator>
    <li><a bdlLink href="#">Parent Page</a></li>
    <li><a bdlLink href="#">Sub-Parent Page</a></li>
  </bdl-breadcrumbs>`,
})
export class BreadcrumbsTrailingScenario {}

// breadcrumbs-pseudo.scenario.tsx — separador ">" (override ListItem ::before + Separator null).
@Component({
  selector: 'bdl-s-breadcrumbs-pseudo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlBreadcrumbs, Link],
  template: `<bdl-breadcrumbs separator="pseudo">
    <li><a bdlLink href="#">Parent Page</a></li>
    <li><a bdlLink href="#">Sub-Parent Page</a></li>
    <li><span>Current Page</span></li>
  </bdl-breadcrumbs>`,
})
export class BreadcrumbsPseudoScenario {}

// breadcrumbs-icon-overrides.scenario.tsx — aproximação (X verde no separador via tema React).
@Component({
  selector: 'bdl-s-breadcrumbs-icon-overrides',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlBreadcrumbs, Link],
  template: `<bdl-breadcrumbs separator="icon-override">
    <li><a bdlLink href="#">Parent Page</a></li>
    <li><a bdlLink href="#">Sub-Parent Page</a></li>
    <li><span>Current Page</span></li>
  </bdl-breadcrumbs>`,
})
export class BreadcrumbsIconOverridesScenario {}
