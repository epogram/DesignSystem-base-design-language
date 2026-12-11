import { ChangeDetectionStrategy, Component, ViewEncapsulation, signal } from '@angular/core';
import { Button } from '@epogram/bdl/button';
import {
  BdlFlyoutMenu,
  MenuItem,
  MenuSection,
  MenuSectionDetail,
} from '@epogram/bdl/flyout-menu';

/** Itens de "Ajuda" carregados sob demanda (seção sem items → sectionOpen). */
const AJUDA_ITEMS: MenuItem[] = [
  { icon: 'quiz', name: 'Perguntas frequentes', description: 'Dúvidas comuns', routerLink: null, component: null, text: 'Veja as dúvidas mais comuns sobre a plataforma.' },
  { icon: 'support_agent', name: 'Falar com suporte', description: 'Abrir chamado', routerLink: { label: 'Suporte', link: '/suporte', target: null, closeMenu: true }, component: null, text: null },
];

/**
 * Cenário do FlyoutMenu — cópia fiel do drawer-menu (sections → items → detail).
 * Desacoplado: o cenário fornece `sections`, carrega itens sob demanda no
 * (sectionOpen) e navega no (itemActivate). Rodapé projetado via #flyoutFooter.
 */
@Component({
  selector: 'bdl-s-flyout-menu',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlFlyoutMenu, Button],
  template: `<div style="padding:16px;display:flex;flex-direction:column;gap:16px;align-items:flex-start">
    <bdl-button kind="primary" (buttonClick)="open.set(true)">Abrir menu</bdl-button>

    <span style="font:var(--bdl-font-ParagraphSmall);color:var(--bdl-content-secondary)">
      itemActivate →
      @if (lastAction(); as a) {
        <code style="font:var(--bdl-font-MonoParagraphSmall);background:var(--bdl-background-secondary);padding:2px 6px;border-radius:4px">{{ a }}</code>
      } @else {
        <span style="color:var(--bdl-content-tertiary)">nenhuma ação ainda</span>
      }
    </span>

    <bdl-flyout-menu
      [(open)]="open"
      [sections]="sections()"
      [loading]="loading()"
      (sectionOpen)="onSectionOpen($event)"
      (itemActivate)="onActivate($event)"
    />
  </div>`,
})
export class FlyoutMenuScenario {
  protected readonly open = signal(false);
  protected readonly loading = signal(false);
  protected readonly lastAction = signal<string | null>(null);

  protected readonly sections = signal<MenuSection[]>([
    {
      id: 'conta',
      name: 'Conta',
      description: 'Perfil e preferências',
      items: [
        { icon: 'badge', name: 'Perfil', description: 'Nome, foto e bio', routerLink: null, component: null, text: 'Aqui você edita nome, foto e bio do seu perfil.' },
        { icon: 'notifications', name: 'Notificações', description: 'Preferências de aviso', routerLink: null, component: null, text: 'Escolha quais notificações deseja receber.' },
        { icon: 'logout', name: 'Sair', description: 'Encerrar sessão', routerLink: { label: 'Sair', link: '/logout', target: null, closeMenu: true }, component: null, text: null },
      ],
    } as MenuSectionDetail,
    // Seção sem items → carregada sob demanda (sectionOpen).
    { id: 'ajuda', name: 'Ajuda', description: 'Central de ajuda' },
    {
      id: 'sobre',
      name: 'Sobre',
      description: 'Informações do app',
      items: [
        { icon: 'description', name: 'Termos de uso', description: 'Políticas', routerLink: null, component: null, text: 'Conteúdo dos termos de uso da plataforma.' },
        { icon: 'info', name: 'Versão', description: 'Build atual', routerLink: null, component: null, text: 'Epogram — design system BDL. Versão 1.0.' },
      ],
    } as MenuSectionDetail,
  ]);

  onSectionOpen(id: string): void {
    if (id !== 'ajuda') return;
    this.loading.set(true);
    // Simula carregamento da API.
    setTimeout(() => {
      this.sections.update((list) =>
        list.map((s) => (s.id === 'ajuda' ? ({ ...s, items: AJUDA_ITEMS } as MenuSectionDetail) : s)),
      );
      this.loading.set(false);
    }, 700);
  }

  onActivate(item: MenuItem): void {
    this.lastAction.set(item.name + ' → ' + (item.routerLink?.link ?? ''));
    this.open.set(false);
  }
}
