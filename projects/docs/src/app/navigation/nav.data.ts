import { BdlNavCategory, BdlNavItem } from './nav.model';

/**
 * Árvore de navegação — idêntica a `documentation-site/routes.jsx` do Base Web
 * (mesmos títulos, categorias e ids). `status`: ready=pronta, soon=em construção,
 * na=conceito React-only (documentado, sem componente Angular).
 */
export const BW_NAV: BdlNavCategory[] = [
  {
    label: 'Getting started',
    icon: 'rocket_launch',
    groups: [
      {
        label: 'Getting started',
        items: [{ label: 'Home', path: '', status: 'ready' }],
      },
    ],
  },
  {
    label: 'Design System',
    icon: 'palette',
    groups: [
      {
        label: 'Styles',
        items: [
          { label: 'Design tokens', path: 'design-system/styles/design-tokens', status: 'soon' },
          {
            label: 'Typography Overview',
            path: 'design-system/styles/typography-overview',
            status: 'ready',
          },
          {
            label: 'Typography Tokens',
            path: 'design-system/styles/typography-tokens',
            status: 'ready',
          },
          {
            label: 'Typography Tokens — Mono',
            path: 'design-system/styles/typography-tokens-mono',
            status: 'ready',
          },
          { label: 'Dimensions', path: 'design-system/styles/dimensions', status: 'ready' },
          { label: 'Layout grids', path: 'design-system/styles/layout-grids', status: 'ready' },
          {
            label: 'Layout grids — Building',
            path: 'design-system/styles/layout-grids-building',
            status: 'ready',
          },
          { label: 'Corner radius', path: 'design-system/styles/corner-radius', status: 'ready' },
          {
            label: 'Corner radius — Tokens',
            path: 'design-system/styles/corner-radius-token-mapping',
            status: 'ready',
          },
          { label: 'Elevation', path: 'design-system/styles/elevation', status: 'ready' },
        ],
      },
      {
        label: 'Expression',
        items: [
          { label: 'Illicons', path: 'design-system/expression/illicons', status: 'ready' },
          { label: 'Icons', path: 'design-system/expression/icons', status: 'ready' },
          { label: 'Motion', path: 'design-system/expression/motion', status: 'ready' },
          {
            label: 'Motion — Transitions',
            path: 'design-system/expression/transitions',
            status: 'ready',
          },
          { label: 'Motion — Timing', path: 'design-system/expression/timing', status: 'ready' },
        ],
      },
      {
        label: 'Content design',
        items: [
          { label: 'Overview', path: 'design-system/content-design/overview', status: 'ready' },
          {
            label: 'Writing for users',
            path: 'design-system/content-design/writing-for-users',
            status: 'ready',
          },
          {
            label: 'Product voice',
            path: 'design-system/content-design/product-voice',
            status: 'ready',
          },
          {
            label: 'Product tone',
            path: 'design-system/content-design/product-tone',
            status: 'ready',
          },
          {
            label: 'Global writing',
            path: 'design-system/content-design/global-writing',
            status: 'ready',
          },
          {
            label: 'Content heuristics',
            path: 'design-system/content-design/content-heuristics',
            status: 'ready',
          },
          { label: 'Acronyms', path: 'design-system/content-design/acronyms', status: 'ready' },
          {
            label: 'Abbreviations',
            path: 'design-system/content-design/abbreviations',
            status: 'ready',
          },
          {
            label: 'Capitalization',
            path: 'design-system/content-design/capitalization',
            status: 'ready',
          },
          {
            label: 'Contractions',
            path: 'design-system/content-design/contractions',
            status: 'ready',
          },
          { label: 'Dates', path: 'design-system/content-design/dates', status: 'ready' },
          { label: 'Emojis', path: 'design-system/content-design/emojis', status: 'ready' },
          {
            label: 'Map annotations',
            path: 'design-system/content-design/map-annotations',
            status: 'ready',
          },
          {
            label: 'Error messages',
            path: 'design-system/content-design/error-messages',
            status: 'ready',
          },
          {
            label: 'Text messages',
            path: 'design-system/content-design/text-messages',
            status: 'ready',
          },
          {
            label: 'Push notifications',
            path: 'design-system/content-design/push-notifications',
            status: 'ready',
          },
          {
            label: 'Ring messages',
            path: 'design-system/content-design/ring-messages',
            status: 'ready',
          },
          { label: 'Money', path: 'design-system/content-design/money', status: 'ready' },
          { label: 'Numbers', path: 'design-system/content-design/numbers', status: 'ready' },
          {
            label: 'Punctuation',
            path: 'design-system/content-design/punctuation',
            status: 'ready',
          },
          { label: 'Time', path: 'design-system/content-design/time', status: 'ready' },
        ],
      },
      {
        label: 'Product inclusion — Inclusive content',
        items: [
          { label: 'Ability', path: 'design-system/product-inclusion/ability', status: 'ready' },
          {
            label: 'Race & Ethnicity',
            path: 'design-system/product-inclusion/race-and-ethnicity',
            status: 'ready',
          },
          {
            label: 'Gender & Sexuality',
            path: 'design-system/product-inclusion/gender-and-sexuality',
            status: 'ready',
          },
          {
            label: 'Culture & Religion',
            path: 'design-system/product-inclusion/culture-and-religion',
            status: 'ready',
          },
          {
            label: 'Socioeconomic Status',
            path: 'design-system/product-inclusion/socioeconomic-status',
            status: 'ready',
          },
        ],
      },
      {
        label: 'Product inclusion — Accessibility',
        items: [
          {
            label: 'Alternative text',
            path: 'design-system/product-inclusion/alternative-text',
            status: 'ready',
          },
          {
            label: 'Understanding disability',
            path: 'design-system/product-inclusion/understanding-disability',
            status: 'ready',
          },
          {
            label: 'A11y first process',
            path: 'design-system/product-inclusion/a11y-first-process',
            status: 'ready',
          },
          {
            label: 'Mobile screen readers',
            path: 'design-system/product-inclusion/mobile-screen-readers',
            status: 'ready',
          },
          {
            label: 'VoiceOver',
            path: 'design-system/product-inclusion/voiceover',
            status: 'ready',
          },
          {
            label: 'TalkBack',
            path: 'design-system/product-inclusion/talkback',
            status: 'ready',
          },
          {
            label: 'Screen reader content',
            path: 'design-system/product-inclusion/screen-reader-content',
            status: 'ready',
          },
          {
            label: 'Annotations',
            path: 'design-system/product-inclusion/annotations',
            status: 'ready',
          },
          {
            label: 'Text resizing',
            path: 'design-system/product-inclusion/text-resizing',
            status: 'ready',
          },
        ],
      },
    ],
  },
  {
    label: 'Document',
    icon: 'article',
    groups: [
      {
        label: 'Action',
        items: [
          { label: 'Button', path: 'document/action/button', status: 'ready' },
          { label: 'Button dock', path: 'document/action/button-dock', status: 'ready' },
          { label: 'Button group', path: 'document/action/button-group', status: 'ready' },
          { label: 'Link', path: 'document/action/link', status: 'ready' },
          { label: 'Sliding button', path: 'document/action/sliding-button', status: 'ready' },
          { label: 'Tile', path: 'document/action/tile', status: 'ready' },
          { label: 'Timed button', path: 'document/action/timed-button', status: 'ready' },
        ],
      },
      {
        label: 'Input & control',
        items: [
          { label: 'Check', path: 'document/input-control/check', status: 'ready' },
          { label: 'Date picker', path: 'document/input-control/date-picker', status: 'na' },
          { label: 'File upload', path: 'document/input-control/file-upload', status: 'ready' },
          { label: 'Menu', path: 'document/input-control/menu', status: 'ready' },
          { label: 'PIN code', path: 'document/input-control/pin-code', status: 'ready' },
          { label: 'Radio', path: 'document/input-control/radio', status: 'ready' },
          {
            label: 'Segmented control',
            path: 'document/input-control/segmented-control',
            status: 'ready',
          },
          { label: 'Select', path: 'document/input-control/select', status: 'na' },
          { label: 'Slider', path: 'document/input-control/slider', status: 'ready' },
          { label: 'Star rating', path: 'document/input-control/star-rating', status: 'ready' },
          { label: 'Stepper', path: 'document/input-control/stepper', status: 'ready' },
          { label: 'Switch', path: 'document/input-control/switch', status: 'ready' },
          { label: 'Text field', path: 'document/input-control/text-field', status: 'ready' },
          { label: 'Mask', path: 'document/input-control/mask', status: 'ready' },
          { label: 'Time picker', path: 'document/input-control/time-picker', status: 'ready' },
        ],
      },
      {
        label: 'Data display',
        items: [
          { label: 'Accordion', path: 'document/data-display/accordion', status: 'ready' },
          { label: 'Avatar', path: 'document/data-display/avatar', status: 'ready' },
          { label: 'Badge', path: 'document/data-display/badge', status: 'ready' },
          { label: 'Divider', path: 'document/data-display/divider', status: 'ready' },
          {
            label: 'Draggable list',
            path: 'document/data-display/draggable-list',
            status: 'ready',
          },
          { label: 'Drawer', path: 'document/data-display/drawer', status: 'ready' },
          { label: 'Empty state', path: 'document/data-display/empty-state', status: 'ready' },
          { label: 'List item', path: 'document/data-display/list-item', status: 'ready' },
          { label: 'Message card', path: 'document/data-display/message-card', status: 'ready' },
          { label: 'Placeholder', path: 'document/data-display/placeholder', status: 'ready' },
          { label: 'Popover', path: 'document/data-display/popover', status: 'ready' },
          { label: 'Progress bar', path: 'document/data-display/progress-bar', status: 'ready' },
          {
            label: 'Progress circle',
            path: 'document/data-display/progress-circle',
            status: 'ready',
          },
          {
            label: 'Progress steps',
            path: 'document/data-display/progress-steps',
            status: 'ready',
          },
          {
            label: 'Section heading',
            path: 'document/data-display/section-heading',
            status: 'ready',
          },
          { label: 'Tag', path: 'document/data-display/tag', status: 'ready' },
          { label: 'Tooltip', path: 'document/data-display/tooltip', status: 'ready' },
        ],
      },
      {
        label: 'Feedback & status',
        items: [
          { label: 'Banner', path: 'document/feedback-status/banner', status: 'ready' },
          { label: 'Dialog', path: 'document/feedback-status/dialog', status: 'ready' },
          { label: 'Snackbar', path: 'document/feedback-status/snackbar', status: 'ready' },
          {
            label: 'System banner',
            path: 'document/feedback-status/system-banner',
            status: 'ready',
          },
          { label: 'Toast', path: 'document/feedback-status/toast', status: 'ready' },
        ],
      },
      {
        label: 'Surfaces',
        items: [
          { label: 'Card', path: 'document/surfaces/card', status: 'ready' },
          {
            label: 'Modal full screen',
            path: 'document/surfaces/modal-full-screen',
            status: 'ready',
          },
          { label: 'Sheet', path: 'document/surfaces/sheet', status: 'ready' },
        ],
      },
      {
        label: 'Navigation',
        items: [
          {
            label: 'Bottom navigation',
            path: 'document/navigation/bottom-navigation',
            status: 'ready',
          },
          { label: 'Breadcrumbs', path: 'document/navigation/breadcrumbs', status: 'ready' },
          {
            label: 'Navigation header',
            path: 'document/navigation/navigation-header',
            status: 'ready',
          },
          { label: 'Page controls', path: 'document/navigation/page-controls', status: 'ready' },
          { label: 'Pagination', path: 'document/navigation/pagination', status: 'ready' },
          {
            label: 'Side navigation',
            path: 'document/navigation/side-navigation',
            status: 'ready',
          },
          { label: 'Tabs', path: 'document/navigation/tabs', status: 'ready' },
          { label: 'Tree view', path: 'document/navigation/tree-view', status: 'ready' },
        ],
      },
      {
        label: 'Data and tables',
        items: [
          { label: 'Charts', path: 'document/data-and-tables/charts', status: 'ready' },
          { label: 'Data table', path: 'document/data-and-tables/data-table', status: 'ready' },
          { label: 'Table', path: 'document/data-and-tables/table', status: 'ready' },
        ],
      },
    ],
  },
  {
    label: 'Components',
    icon: 'widgets',
    groups: [
      {
        label: 'Inputs',
        items: [
          { label: 'Autocomplete', path: 'components/autocomplete', status: 'ready' },
          { label: 'Button', path: 'components/button', status: 'ready' },
          { label: 'Button Group', path: 'components/button-group', status: 'ready' },
          { label: 'Button Timed', path: 'components/button-timed', status: 'ready' },
          { label: 'Checkbox', path: 'components/checkbox', status: 'ready' },
          { label: 'Combobox', path: 'components/combobox', status: 'ready' },
          { label: 'Input', path: 'components/input', status: 'ready' },
          { label: 'Payment Card', path: 'components/payment-card', status: 'ready' },
          { label: 'Phone Input', path: 'components/phone-input', status: 'soon' },
          { label: 'Pin Code', path: 'components/pin-code', status: 'ready' },
          { label: 'Radio', path: 'components/radio', status: 'ready' },
          { label: 'Slider', path: 'components/slider', status: 'ready' },
          { label: 'Sliding Button', path: 'components/sliding-button', status: 'ready' },
          { label: 'Stepper', path: 'components/stepper', status: 'ready' },
          { label: 'Switch', path: 'components/switch', status: 'ready' },
          { label: 'Textarea', path: 'components/textarea', status: 'ready' },
        ],
      },
      {
        label: 'Pickers',
        items: [
          { label: 'File Uploader', path: 'components/file-uploader', status: 'ready' },
          { label: 'File Uploader Basic', path: 'components/file-uploader-basic', status: 'ready' },
          { label: 'Menu', path: 'components/menu', status: 'ready' },
          { label: 'Rating', path: 'components/rating', status: 'ready' },
          { label: 'Select', path: 'components/select', status: 'ready' },
        ],
      },
      {
        label: 'Date & Time',
        items: [
          { label: 'Datepicker', path: 'components/datepicker', status: 'ready' },
          { label: 'Time Picker', path: 'components/timepicker', status: 'soon' },
          { label: 'Timezone Picker', path: 'components/timezonepicker', status: 'soon' },
        ],
      },
      {
        label: 'Navigation',
        items: [
          { label: 'Breadcrumbs', path: 'components/breadcrumbs', status: 'ready' },
          { label: 'Navigation Bar', path: 'components/app-nav-bar', status: 'ready' },
          { label: 'Header Navigation', path: 'components/header-navigation', status: 'ready' },
          { label: 'Link', path: 'components/link', status: 'ready' },
          { label: 'Mobile Header', path: 'components/mobile-header', status: 'ready' },
          { label: 'Pagination', path: 'components/pagination', status: 'soon' },
          { label: 'Side Navigation', path: 'components/side-navigation', status: 'ready' },
          { label: 'Tabs', path: 'components/tabs', status: 'ready' },
        ],
      },
      {
        label: 'Content',
        items: [
          { label: 'Accordion', path: 'components/accordion', status: 'ready' },
          { label: 'Avatar', path: 'components/avatar', status: 'ready' },
          { label: 'Badge', path: 'components/badge', status: 'ready' },
          { label: 'Drag and Drop List', path: 'components/dnd-list', status: 'ready' },
          { label: 'Heading', path: 'components/heading', status: 'ready' },
          { label: 'Icon', path: 'components/icon', status: 'ready' },
          { label: 'List', path: 'components/list', status: 'ready' },
          { label: 'Message Card', path: 'components/message-card', status: 'ready' },
          { label: 'Tag', path: 'components/tag', status: 'ready' },
          { label: 'Tree View', path: 'components/tree-view', status: 'ready' },
          { label: 'Typography', path: 'components/typography', status: 'ready' },
        ],
      },
      {
        label: 'Tables',
        items: [
          { label: 'Table', path: 'components/table-semantic', status: 'ready' },
          { label: 'Data Table', path: 'components/data-table', status: 'ready' },
          { label: 'Grid Table', path: 'components/table-grid', status: 'ready' },
          { label: 'Flex Table', path: 'components/table', status: 'ready' },
        ],
      },
      {
        label: 'Progress & Validation',
        items: [
          { label: 'Banner', path: 'components/banner', status: 'ready' },
          { label: 'Notification', path: 'components/notification', status: 'ready' },
          { label: 'Progress Bar', path: 'components/progress-bar', status: 'ready' },
          { label: 'Progress Steps', path: 'components/progress-steps', status: 'soon' },
          { label: 'Skeleton', path: 'components/skeleton', status: 'ready' },
          { label: 'Snackbar', path: 'components/snackbar', status: 'ready' },
          { label: 'Spinner', path: 'components/spinner', status: 'ready' },
          { label: 'Toast', path: 'components/toast', status: 'ready' },
        ],
      },
      {
        label: 'Surfaces',
        items: [
          { label: 'Card', path: 'components/card', status: 'ready' },
          { label: 'Drawer', path: 'components/drawer', status: 'ready' },
          { label: 'Modal', path: 'components/modal', status: 'ready' },
          { label: 'Popover', path: 'components/popover', status: 'ready' },
          { label: 'Tooltip', path: 'components/tooltip', status: 'ready' },
        ],
      },
      {
        label: 'Utility',
        items: [
          { label: 'AspectRatioBox', path: 'components/aspect-ratio-box', status: 'ready' },
          { label: 'Divider', path: 'components/divider', status: 'ready' },
        ],
      },
      {
        label: 'Epogram',
        items: [
          { label: 'family-pin', path: 'components/family-pin', status: 'ready' },
        ],
      },
    ],
  },
];

export const BW_NAV_ITEMS: BdlNavItem[] = BW_NAV.flatMap((c) => c.groups.flatMap((g) => g.items));
