import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { Select } from '@epogram/bdl/select';
import { Button } from '@epogram/bdl/button';
import { BdlDrawer } from '@epogram/bdl/drawer';

// drawer--drawer
@Component({
  selector: 'bdl-drawer-scenario',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Button, BdlDrawer],
  template: `
    <bdl-button (click)="isOpen.set(true)">Open Drawer</bdl-button>
    <bdl-drawer
      [isOpen]="isOpen()"
      [animate]="false"
      (drawerClose)="isOpen.set(false)"
    >
      Proin ut dui sed metus pharetra hend rerit vel non mi. Nulla ornare faucibus ex, non
      facilisis nisl. Maecenas aliquet mauris ut tempus.
    </bdl-drawer>
  `,
})
export class DrawerScenario {
  isOpen = signal(true);
}

// drawer--hide-backdrop (showBackdrop=false; container bg override lightskyblue mirrors React overrides.DrawerContainer.style)
@Component({
  selector: 'bdl-drawer-hide-backdrop-scenario',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Button, BdlDrawer],
  template: `
    <bdl-button (click)="isOpen.set(true)">Open Drawer</bdl-button>
    <bdl-drawer
      [isOpen]="isOpen()"
      [animate]="false"
      [showBackdrop]="false"
      [containerStyleOverride]="containerStyle"
      (drawerClose)="isOpen.set(false)"
    >
      Proin ut dui sed metus pharetra hend rerit vel non mi. Nulla ornare faucibus ex, non
      facilisis nisl. Maecenas aliquet mauris ut tempus.
    </bdl-drawer>
  `,
})
export class DrawerHideBackdropScenario {
  isOpen = signal(true);
  containerStyle = { backgroundColor: 'lightskyblue' };
}

// drawer--render-all (content always in DOM even when closed)
@Component({
  selector: 'bdl-drawer-render-all-scenario',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Button, BdlDrawer],
  template: `
    <bdl-button (click)="isOpen.set(true)">Open Drawer</bdl-button>
    <bdl-drawer
      [isOpen]="isOpen()"
      [animate]="false"
      [renderAll]="true"
      (drawerClose)="isOpen.set(false)"
    >
      <div>
        Proin ut dui sed metus pharetra hend rerit vel non mi. Nulla ornare faucibus ex, non
        facilisis nisl. Maecenas aliquet mauris ut tempus.
      </div>
    </bdl-drawer>
  `,
})
export class DrawerRenderAllScenario {
  isOpen = signal(false);
}

// drawer--select (drawer with select inside)
@Component({
  selector: 'bdl-drawer-select-scenario',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Button, BdlDrawer, Select],
  template: `
    <bdl-button (click)="isOpen.set(true)">Open Drawer</bdl-button>
    <bdl-drawer
      [isOpen]="isOpen()"
      [animate]="false"
      (drawerClose)="isOpen.set(false)"
    >
      <bdl-select
        [options]="options"
        labelKey="id"
        valueKey="color"
        placeholder="Start searching"
        [searchable]="true"
      />
    </bdl-drawer>
  `,
})
export class DrawerSelectScenario {
  isOpen = signal(true);
  options = [
    { id: 'AliceBlue', color: '#F0F8FF' },
    { id: 'AntiqueWhite', color: '#FAEBD7' },
    { id: 'Aqua', color: '#00FFFF' },
    { id: 'Aquamarine', color: '#7FFFD4' },
    { id: 'Azure', color: '#F0FFFF' },
    { id: 'Beige', color: '#F5F5DC' },
  ];
}
