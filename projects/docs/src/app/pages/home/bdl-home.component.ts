import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Button } from '@epogram/bdl/button';
import { bdlLink } from '../../navigation/nav.config';

interface Stat {
  value: string;
  label: string;
}

interface Pillar {
  icon: string;
  title: string;
  text: string;
}

interface CategoryCard {
  icon: string;
  title: string;
  text: string;
  link: string;
}

interface Swatch {
  name: string;
  varName: string;
  hex: string;
  onColor: boolean;
}

interface ComponentGroup {
  label: string;
  count: number;
}

/**
 * Landing do laboratório Base Web — apresentação do Design System em `/bdl`.
 * Mantém a estética do documentation-site do Base Web (Uber Move, monocromático
 * + accent) e usa exclusivamente tokens `--bdl-*` (funciona em light/dark).
 */
@Component({
  selector: 'bdl-home',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink, Button],
  templateUrl: './bdl-home.component.html',
  styleUrl: './bdl-home.component.scss',
})
export class BdlHomeComponent {
  private readonly router = inject(Router);
  protected readonly link = bdlLink;

  protected readonly stats: Stat[] = [
    { value: '61', label: 'componentes' },
    { value: '377', label: 'stories' },
    { value: '2', label: 'temas (light/dark)' },
    { value: 'AA', label: 'WCAG' },
  ];

  protected readonly pillars: Pillar[] = [
    {
      icon: 'accessibility_new',
      title: 'Acessibilidade primeiro',
      text: 'Cidadã de primeira classe: foco visível, ARIA, contraste e teclado em todos os componentes.',
    },
    {
      icon: 'palette',
      title: 'Design tokens',
      text: 'Toda a aparência vem de CSS custom properties `--bdl-*` — tematizável sem tocar no componente.',
    },
    {
      icon: 'contrast',
      title: 'Light & dark',
      text: 'Tema claro e escuro nativos, com troca instantânea via `data-bdl-theme` na raiz.',
    },
    {
      icon: 'swap_horiz',
      title: 'LTR & RTL',
      text: 'Direção configurável — layouts espelhados prontos para audiência global.',
    },
  ];

  protected readonly categories: CategoryCard[] = [
    {
      icon: 'tune',
      title: 'Design tokens',
      text: 'Cores, tipografia, espaçamento, raio e elevação — a fonte única de verdade.',
      link: 'design-system/styles/design-tokens',
    },
    {
      icon: 'text_fields',
      title: 'Tipografia',
      text: 'Sistema modular Uber Move com papéis semânticos: Display, Heading, Label e Paragraph.',
      link: 'design-system/styles/typography-overview',
    },
    {
      icon: 'widgets',
      title: 'Componentes',
      text: 'Galeria completa com 61 clones do Base Web e 377 stories interativas.',
      link: 'components',
    },
    {
      icon: 'animation',
      title: 'Ícones & motion',
      text: 'Illicons, transições e curvas de tempo que dão vida à interface.',
      link: 'design-system/expression/icons',
    },
    {
      icon: 'edit_note',
      title: 'Content design',
      text: 'Voz, tom e heurísticas de escrita para produtos consistentes.',
      link: 'design-system/content-design/overview',
    },
    {
      icon: 'diversity_3',
      title: 'Product inclusion',
      text: 'Práticas de produto inclusivo e processo a11y-first documentados.',
      link: 'design-system/product-inclusion/ability',
    },
  ];

  protected readonly palette: Swatch[] = [
    { name: 'Primary', varName: '--bdl-primary', hex: '#000000', onColor: true },
    { name: 'Accent', varName: '--bdl-accent', hex: '#276EF1', onColor: true },
    { name: 'Negative', varName: '--bdl-negative', hex: '#E11900', onColor: true },
    { name: 'Warning', varName: '--bdl-warning', hex: '#FFC043', onColor: false },
    { name: 'Positive', varName: '--bdl-positive', hex: '#06C167', onColor: true },
  ];

  protected readonly componentGroups: ComponentGroup[] = [
    { label: 'Inputs', count: 15 },
    { label: 'Content', count: 11 },
    { label: 'Navigation', count: 8 },
    { label: 'Progress & Validation', count: 8 },
    { label: 'Surfaces', count: 5 },
    { label: 'Pickers', count: 5 },
    { label: 'Tables', count: 4 },
    { label: 'Date & Time', count: 3 },
    { label: 'Utility', count: 2 },
  ];

  /** Navegação SPA usada pelos CTAs do hero. */
  protected go(path: string): void {
    void this.router.navigate(bdlLink(path));
  }
}
