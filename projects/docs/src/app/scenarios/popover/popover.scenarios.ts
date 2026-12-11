import { ChangeDetectionStrategy, Component, ViewEncapsulation, signal } from '@angular/core';
import { Button } from '@epogram/bdl/button';
import { BdlButtonGroup } from '@epogram/bdl/button-group';
import { BdlPopover, PopoverPlacement, PopoverTrigger } from '@epogram/bdl/popover';
import { ProgressBar } from '@epogram/bdl/progress-bar';
import { Option, Select } from '@epogram/bdl/select';

/** Scenarios portadas de `src/popover/__tests__/*.scenario.tsx`. */

const PLACEMENTS: PopoverPlacement[] = [
  'auto', 'topLeft', 'top', 'topRight',
  'rightTop', 'right', 'rightBottom',
  'bottomRight', 'bottom', 'bottomLeft',
  'leftBottom', 'left', 'leftTop',
];

const COLOR_OPTS: Option[] = [
  { id: 'AliceBlue', label: 'AliceBlue' },
  { id: 'AntiqueWhite', label: 'AntiqueWhite' },
  { id: 'Aqua', label: 'Aqua' },
  { id: 'Aquamarine', label: 'Aquamarine' },
  { id: 'Azure', label: 'Azure' },
  { id: 'Beige', label: 'Beige' },
];

// popover.scenario.tsx — isOpen (sempre aberto), Button trigger, content "content".
@Component({
  selector: 'bdl-s-popover',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlPopover, Button],
  template: `
    <div style="padding:60px">
      <bdl-popover [isOpen]="true">
        <bdl-button>Open</bdl-button>
        <div bdlPopoverContent style="padding:8px">content</div>
      </bdl-popover>
    </div>
  `,
})
export class PopoverScenario {}

// popover-click.scenario.tsx — StatefulPopover (clique alterna).
//
// Réplica exata do menu "mais ações" do `channel-toolbar`: popover CONTROLADO
// (`isOpen` + `isOpenChange`, para o item escolhido poder fechá-lo), gatilho circular
// secundário e conteúdo no padrão `bdl-popover__menu` — button-group terciário
// empilhado. Um `bdl-menu` aqui dentro traria fundo, borda e sombra próprios sobre os
// do popover, e as duas superfícies viram um cartão dentro de outro.
@Component({
  selector: 'bdl-s-popover-click',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlPopover, Button, BdlButtonGroup],
  template: `
    <div style="padding:60px">
      <bdl-popover
        placement="bottomRight"
        accessibilityType="none"
        [isOpen]="menuOpen()"
        (isOpenChange)="menuOpen.set($event)"
      >
        <bdl-button kind="secondary" shape="circle" ariaLabel="Mais ações">
          <span class="material-symbols-rounded" aria-hidden="true">more_vert</span>
        </bdl-button>

        <div bdlPopoverContent class="bdl-popover__menu">
          <bdl-button-group kind="tertiary" ariaLabel="Mais ações">
            <bdl-button [block]="true" [disabled]="true" ariaLabel="Métricas — indisponível">
              <span class="material-symbols-rounded" aria-hidden="true">monitoring</span>
              Métricas
            </bdl-button>

            <bdl-button [block]="true" (buttonClick)="menuOpen.set(false)">
              <span class="material-symbols-rounded" aria-hidden="true">functions</span>
              Números do canal
            </bdl-button>
          </bdl-button-group>
        </div>
      </bdl-popover>
    </div>
  `,
})
export class PopoverClickScenario {
  protected readonly menuOpen = signal(false);
}

// popover-hover.scenario.tsx — StatefulPopover triggerType hover.
@Component({
  selector: 'bdl-s-popover-hover',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlPopover, Button],
  template: `
    <div style="padding:60px">
      <bdl-popover triggerType="hover">
        <bdl-button>Open</bdl-button>
        <div bdlPopoverContent style="padding:8px">content</div>
      </bdl-popover>
    </div>
  `,
})
export class PopoverHoverScenario {}

// popover-autofocus.scenario.tsx — StatefulPopover with focusable input in content.
@Component({
  selector: 'bdl-s-popover-auto-focus-without-focus-lock',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlPopover, Button],
  template: `
    <div style="padding:60px">
      <bdl-popover triggerType="click">
        <bdl-button>Click me</bdl-button>
        <div bdlPopoverContent style="padding:20px">
          Hello, there!
          <input placeholder="Focusable Element" aria-label="Focusable Element" />
        </div>
      </bdl-popover>
    </div>
  `,
})
export class PopoverAutoFocusWithoutFocusLockScenario {}

// popover-dynamic-triggertype.scenario.tsx — triggerType switches between hover and click.
@Component({
  selector: 'bdl-s-popover-dynamic-trigger-type',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlPopover],
  template: `
    <div style="padding:60px">
      <bdl-popover
        [isOpen]="isOpen()"
        [triggerType]="triggerType()"
        (isOpenChange)="onOpenChange($event)"
      >
        <button
          (click)="onTriggerClick()"
          (mouseenter)="onMouseEnter()"
          (mouseleave)="onMouseLeave()"
        >click or hover me</button>
        <div bdlPopoverContent>
          <p [id]="triggerType() === 'hover' ? 'content-hover' : 'content-click'">
            {{ triggerType() === 'hover' ? 'hover' : 'click' }}
          </p>
        </div>
      </bdl-popover>
      <p id="outside-target">click outside target</p>
    </div>
  `,
})
export class PopoverDynamicTriggerTypeScenario {
  protected readonly isOpen = signal(false);
  protected readonly triggerType = signal<PopoverTrigger>('hover');

  protected onTriggerClick(): void { this.triggerType.set('click'); }
  protected onMouseEnter(): void {
    if (this.triggerType() === 'hover') this.isOpen.set(true);
  }
  protected onMouseLeave(): void {
    if (this.triggerType() === 'hover') { this.isOpen.set(false); this.triggerType.set('hover'); }
  }
  protected onOpenChange(open: boolean): void {
    if (!open) { this.isOpen.set(false); this.triggerType.set('hover'); }
  }
}

// popover-focus-loop.scenario.tsx — focusLock hover trigger with tabIndex div.
@Component({
  selector: 'bdl-s-popover-focus-loop',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlPopover],
  template: `
    <div style="padding:60px">
      <bdl-popover triggerType="hover">
        <button>hover</button>
        <div bdlPopoverContent data-e2e="content" tabindex="0" style="padding:8px">hello</div>
      </bdl-popover>
    </div>
  `,
})
export class PopoverFocusLoopScenario {}

// popover-large-margin.scenario.tsx — popoverMargin=30, two popovers (with/without arrow).
@Component({
  selector: 'bdl-s-popover-large-margin',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlPopover, Button],
  template: `
    <div style="background-color:lightskyblue;padding:80px 40px">
      <div style="margin-bottom:32px">
        <bdl-popover [isOpen]="true" [popoverMargin]="30" accessibilityType="tooltip">
          <bdl-button>Open</bdl-button>
          <div bdlPopoverContent style="padding:8px">content</div>
        </bdl-popover>
      </div>
      <div>
        <bdl-popover [isOpen]="true" [popoverMargin]="30" accessibilityType="tooltip" showArrow>
          <bdl-button>Open</bdl-button>
          <div bdlPopoverContent style="padding:8px">content</div>
        </bdl-popover>
      </div>
    </div>
  `,
})
export class PopoverLargeMarginScenario {}

// popover-position.scenario.tsx — all PLACEMENT values shown simultaneously.
@Component({
  selector: 'bdl-s-popover-position',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlPopover],
  template: `
    <div>
      <div style="background-color:lightskyblue;display:flex;flex-direction:column;align-items:center;
                  height:500px;flex-wrap:wrap;padding-top:24px;overflow:auto">
        @for (p of placements; track p) {
          <div style="padding:64px 48px">
            <bdl-popover [isOpen]="true" [placement]="p" showArrow>
              <span>{{ p }}</span>
              <div bdlPopoverContent style="padding:12px">content</div>
            </bdl-popover>
          </div>
        }
      </div>
    </div>
  `,
})
export class PopoverPositionScenario {
  protected readonly placements = PLACEMENTS;
}

// popover-preventScroll-on-focus.scenario.tsx — sticky header with popover, tall page.
@Component({
  selector: 'bdl-s-popover-prevent-scroll-on-focus',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlPopover, Button],
  template: `
    <div>
      <div style="position:sticky;top:0;z-index:100;background:white;padding:8px;
                  display:flex;justify-content:center;border-bottom:1px solid #ccc">
        <bdl-popover triggerType="click" renderAll accessibilityType="menu">
          <bdl-button>Click Me</bdl-button>
          <div bdlPopoverContent data-e2e="content" tabindex="0" style="padding:16px">
            <h2 style="margin:0 0 8px">hello</h2>
          </div>
        </bdl-popover>
      </div>
      <div style="height:200px;display:flex;justify-content:center;align-items:center;
                  background-color:whitesmoke">
        <p style="text-align:center;max-width:400px">
          Scroll down, then click "Click Me" — the page should not scroll back to top.
        </p>
      </div>
      <div style="height:100vh;background-color:lightgrey;display:flex;justify-content:center;align-items:center">
        <h2>Scroll zone</h2>
      </div>
    </div>
  `,
})
export class PopoverPreventScrollOnFocusScenario {}

// popover-progress-bar.scenario.tsx — ProgressBar wrapped in hover popover.
@Component({
  selector: 'bdl-s-popover-progress-bar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlPopover, ProgressBar],
  template: `
    <div style="padding:60px;width:300px">
      <bdl-popover triggerType="hover" accessibilityType="tooltip">
        <bdl-progress-bar [value]="30" aria-label="Progress" />
        <div bdlPopoverContent style="padding:12px 16px;font:var(--bdl-font-ParagraphSmall)">hello world</div>
      </bdl-popover>
    </div>
  `,
})
export class PopoverProgressBarScenario {}

// popover-render-all.scenario.tsx — renderAll (content stays in DOM when closed).
@Component({
  selector: 'bdl-s-popover-render-all',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlPopover, Button],
  template: `
    <div style="padding:60px">
      <bdl-popover triggerType="click" renderAll accessibilityType="tooltip">
        <bdl-button>Open</bdl-button>
        <div bdlPopoverContent id="content" style="padding:8px">content</div>
      </bdl-popover>
    </div>
  `,
})
export class PopoverRenderAllScenario {}

// popover-reposition.scenario.tsx — click-triggered popover with expandable content.
@Component({
  selector: 'bdl-s-popover-reposition',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlPopover, Button],
  template: `
    <div style="display:flex;justify-content:center;padding:80px">
      <bdl-popover triggerType="click" placement="bottom" accessibilityType="tooltip">
        <bdl-button id="e2e-open">Open</bdl-button>
        <div bdlPopoverContent id="e2e-popover" style="padding:8px">
          <button id="e2e-update" style="margin-right:8px" type="button"
            (click)="expanded.update(v => !v)">update</button>
          @if (expanded()) {
            <span id="e2e-expanded">hello world!</span>
          } @else {
            hello
          }
        </div>
      </bdl-popover>
    </div>
  `,
})
export class PopoverRepositionScenario {
  protected readonly expanded = signal(false);
}

// popover-reposition-with-anchor-update.scenario.tsx — multi Select that acts as anchor update.
@Component({
  selector: 'bdl-s-popover-reposition-with-anchor-update',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [Select],
  template: `
    <div style="width:200px;padding:20px">
      <bdl-select
        [options]="opts"
        [multi]="true"
        startOpen
        placeholder="Select color"
        ariaLabel="Select color"
      />
    </div>
  `,
})
export class PopoverRepositionWithAnchorUpdateScenario {
  protected readonly opts = COLOR_OPTS;
}

// popover-scroll.scenario.tsx — two popovers placed after 1500px scroll zone.
@Component({
  selector: 'bdl-s-popover-scroll',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlPopover],
  template: `
    <div style="height:2000px">
      <div style="height:1500px;display:flex;align-items:flex-start;padding:16px">
        <p>scroll down for test cases</p>
      </div>
      <div style="display:flex;justify-content:center;gap:32px;padding:40px">
        <div id="case-not-focus-locked">
          <bdl-popover triggerType="click">
            <button id="button-not-focus-locked">not-focus-locked</button>
            <div bdlPopoverContent id="content" style="padding:8px">
              <p>content</p>
              <input aria-label="Content input" />
            </div>
          </bdl-popover>
        </div>
        <div id="case-focus-locked">
          <bdl-popover triggerType="click">
            <button id="button-focus-locked">focus-locked</button>
            <div bdlPopoverContent style="padding:8px">
              <p>content</p>
              <input aria-label="Content input focus locked" />
            </div>
          </bdl-popover>
        </div>
      </div>
    </div>
  `,
})
export class PopoverScrollScenario {}

// popover-select.scenario.tsx — Popover with a Select inside the content.
@Component({
  selector: 'bdl-s-popover-select',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlPopover, Button, Select],
  template: `
    <div style="padding:40px">
      <div data-e2e="outside-popover" style="margin-bottom:16px">Element outside of the popover to click on</div>
      <bdl-popover triggerType="click" accessibilityType="tooltip">
        <bdl-button>Open</bdl-button>
        <div bdlPopoverContent style="padding:8px;min-width:220px">
          <bdl-select
            [options]="opts"
            placeholder="Start searching"
            ariaLabel="Start searching"
            [searchable]="true"
          />
        </div>
      </bdl-popover>
    </div>
  `,
})
export class PopoverSelectScenario {
  protected readonly opts = COLOR_OPTS;
}
