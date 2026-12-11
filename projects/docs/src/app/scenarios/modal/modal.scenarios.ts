import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { Select } from '@epogram/bdl/select';
import { Button } from '@epogram/bdl/button';
import {
  BdlModal,
  BdlModalHeader,
  BdlModalBody,
  BdlModalFooter,
  BdlModalButton,
} from '@epogram/bdl/modal';

const BODY_TEXT =
  'Proin ut dui sed metus pharetra hend rerit vel non mi. Nulla ornare faucibus ex, non facilisis nisl. Maecenas aliquet mauris ut tempus.';

// modal--modal
@Component({
  selector: 'bdl-modal-default-scenario',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BdlModal, BdlModalHeader, BdlModalBody, BdlModalFooter, BdlModalButton, Button],
  template: `
    <div style="padding:16px">
      <bdl-button (buttonClick)="isOpen.set(true)">Open Modal</bdl-button>
      <bdl-modal [isOpen]="isOpen()" (modalClose)="isOpen.set(false)" size="default">
        <bdl-modal-header>Hello world</bdl-modal-header>
        <bdl-modal-body>{{ body }}</bdl-modal-body>
        <bdl-modal-footer>
          <bdl-modal-button (buttonClick)="isOpen.set(false)">Cancel</bdl-modal-button>
          <bdl-modal-button (buttonClick)="isOpen.set(false)">Okay</bdl-modal-button>
        </bdl-modal-footer>
      </bdl-modal>
    </div>
  `,
})
export class ModalScenario {
  isOpen = signal(true);
  body = BODY_TEXT;
}

// modal--modal-uncloseable
@Component({
  selector: 'bdl-modal-uncloseable-scenario',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BdlModal, BdlModalHeader, BdlModalBody, BdlModalFooter, BdlModalButton, Button],
  template: `
    <div style="padding:16px">
      <bdl-button (buttonClick)="isOpen.set(true)">Open Modal</bdl-button>
      <bdl-modal [isOpen]="isOpen()" [closeable]="false" (modalClose)="isOpen.set(false)" size="default">
        <bdl-modal-header>Hello world</bdl-modal-header>
        <bdl-modal-body>{{ body }}</bdl-modal-body>
        <bdl-modal-footer>
          <bdl-modal-button (buttonClick)="isOpen.set(false)">Cancel</bdl-modal-button>
          <bdl-modal-button (buttonClick)="isOpen.set(false)">Okay</bdl-modal-button>
        </bdl-modal-footer>
      </bdl-modal>
    </div>
  `,
})
export class ModalUncloseableScenario {
  isOpen = signal(true);
  body = BODY_TEXT;
}

// modal--modal-select
@Component({
  selector: 'bdl-modal-select-scenario',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BdlModal, BdlModalHeader, BdlModalBody, Button, Select],
  template: `
    <div style="padding:16px">
      <bdl-button (buttonClick)="isOpen.set(true)">Open Modal</bdl-button>
      <bdl-modal [isOpen]="isOpen()" (modalClose)="isOpen.set(false)">
        <bdl-modal-header>Hello world</bdl-modal-header>
        <bdl-modal-body>
          <bdl-select
            [options]="colors"
            labelKey="id"
            valueKey="color"
            placeholder="Start searching"
          />
        </bdl-modal-body>
      </bdl-modal>
    </div>
  `,
})
export class ModalSelectScenario {
  isOpen = signal(true);
  colors = [
    { id: 'AliceBlue', color: '#F0F8FF' },
    { id: 'AntiqueWhite', color: '#FAEBD7' },
    { id: 'Aqua', color: '#00FFFF' },
    { id: 'Aquamarine', color: '#7FFFD4' },
    { id: 'Azure', color: '#F0FFFF' },
    { id: 'Beige', color: '#F5F5DC' },
  ];
}

// modal--modal-rtl
@Component({
  selector: 'bdl-modal-rtl-scenario',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BdlModal, BdlModalHeader, BdlModalBody, BdlModalFooter, BdlModalButton, Button],
  template: `
    <div style="padding:16px" dir="rtl">
      <bdl-button (buttonClick)="isOpen.set(true)">Open Modal</bdl-button>
      <bdl-modal [isOpen]="isOpen()" (modalClose)="isOpen.set(false)" size="default">
        <bdl-modal-header>Hello world</bdl-modal-header>
        <bdl-modal-body>{{ body }}</bdl-modal-body>
        <bdl-modal-footer>
          <bdl-modal-button (buttonClick)="isOpen.set(false)">Cancel</bdl-modal-button>
          <bdl-modal-button (buttonClick)="isOpen.set(false)">Okay</bdl-modal-button>
        </bdl-modal-footer>
      </bdl-modal>
    </div>
  `,
})
export class ModalRtlScenario {
  isOpen = signal(true);
  body = BODY_TEXT;
}
