import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { Button } from '@epogram/bdl/button';
import { BdlHeaderNavigation, BdlNavList, BdlNavItem } from '@epogram/bdl/header-navigation';
import { Link } from '@epogram/bdl/link';

// header-navigation.scenario.tsx — navbar com menu, marca, links e botão.
@Component({
  selector: 'bdl-s-header-navigation',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlHeaderNavigation, BdlNavList, BdlNavItem, Button, Link],
  template: `<bdl-header-navigation>
    <ul bdlNavList align="left">
      <li bdlNavItem>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-label="Menu" role="img">
          <rect x="4" y="11" width="16" height="2" rx="1" />
          <rect x="4" y="5" width="16" height="2" rx="1" />
          <rect x="4" y="17" width="16" height="2" rx="1" />
        </svg>
      </li>
      <li bdlNavItem>Uber</li>
    </ul>
    <ul bdlNavList align="center"></ul>
    <ul bdlNavList align="right">
      <li bdlNavItem><a bdlLink>Tab Link One</a></li>
      <li bdlNavItem><a bdlLink>Tab Link Two</a></li>
      <li bdlNavItem><a bdlLink>Tab Link Three</a></li>
    </ul>
    <ul bdlNavList align="right">
      <li bdlNavItem><bdl-button>Get started</bdl-button></li>
    </ul>
  </bdl-header-navigation>`,
})
export class HeaderNavigationScenario {}
