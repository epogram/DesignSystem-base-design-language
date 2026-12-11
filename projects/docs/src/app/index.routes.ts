import { Routes } from '@angular/router';

/** Rotas do laboratório Base Web (Angular), montadas em `/bdl`. */
export const BASE_DESIGN_LANGUAGE_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./layouts/docs-shell/bdl-docs-shell.component').then((m) => m.BdlDocsShellComponent),
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./pages/home/bdl-home.component').then((m) => m.BdlHomeComponent),
        data: { title: 'Home' },
      },
      {
        path: 'components',
        loadComponent: () =>
          import('./pages/components/bdl-components-page.component').then(
            (m) => m.BdlComponentsPageComponent,
          ),
        data: { title: 'Components' },
      },
      {
        path: 'design-system/styles/design-tokens',
        loadComponent: () =>
          import('./pages/design-system/styles/bdl-design-tokens-page.component').then(
            (m) => m.BdlDesignTokensPageComponent,
          ),
        data: { title: 'Design Tokens' },
      },
      {
        path: 'design-system/styles/typography-overview',
        loadComponent: () =>
          import('./pages/design-system/styles/bdl-typography-overview-page.component').then(
            (m) => m.BdlTypographyOverviewPageComponent,
          ),
        data: { title: 'Typography' },
      },
      {
        path: 'design-system/styles/typography-tokens',
        loadComponent: () =>
          import('./pages/design-system/styles/bdl-typography-tokens-page.component').then(
            (m) => m.BdlTypographyTokensPageComponent,
          ),
        data: { title: 'Typography' },
      },
      {
        path: 'design-system/styles/typography-tokens-mono',
        loadComponent: () =>
          import('./pages/design-system/styles/bdl-typography-tokens-mono-page.component').then(
            (m) => m.BdlTypographyTokensMonoPageComponent,
          ),
        data: { title: 'Typography' },
      },
      {
        path: 'design-system/styles/dimensions',
        loadComponent: () =>
          import('./pages/design-system/styles/bdl-dimensions-page.component').then(
            (m) => m.BdlDimensionsPageComponent,
          ),
        data: { title: 'Dimensions' },
      },
      {
        path: 'design-system/styles/layout-grids',
        loadComponent: () =>
          import('./pages/design-system/styles/bdl-layout-grids-page.component').then(
            (m) => m.BdlLayoutGridsPageComponent,
          ),
        data: { title: 'Layout grids' },
      },
      {
        path: 'design-system/styles/layout-grids-building',
        loadComponent: () =>
          import('./pages/design-system/styles/bdl-layout-grids-building-page.component').then(
            (m) => m.BdlLayoutGridsBuildingPageComponent,
          ),
        data: { title: 'Layout grids — Building layouts' },
      },
      {
        path: 'design-system/styles/corner-radius',
        loadComponent: () =>
          import('./pages/design-system/styles/bdl-corner-radius-page.component').then(
            (m) => m.BdlCornerRadiusPageComponent,
          ),
        data: { title: 'Corner radius' },
      },
      {
        path: 'design-system/styles/corner-radius-token-mapping',
        loadComponent: () =>
          import('./pages/design-system/styles/bdl-corner-radius-token-mapping-page.component').then(
            (m) => m.BdlCornerRadiusTokenMappingPageComponent,
          ),
        data: { title: 'Corner radius — Token mapping' },
      },
      {
        path: 'design-system/styles/elevation',
        loadComponent: () =>
          import('./pages/design-system/styles/bdl-elevation-page.component').then(
            (m) => m.BdlElevationPageComponent,
          ),
        data: { title: 'Elevation' },
      },
      {
        path: 'design-system/expression/illicons',
        loadComponent: () =>
          import('./pages/design-system/expression/bdl-illicons-page.component').then(
            (m) => m.BdlIlliconsPageComponent,
          ),
        data: { title: 'Illicons' },
      },
      {
        path: 'design-system/expression/icons',
        loadComponent: () =>
          import('./pages/design-system/expression/bdl-icons-page.component').then(
            (m) => m.BdlIconsPageComponent,
          ),
        data: { title: 'Icons' },
      },
      {
        path: 'design-system/expression/motion',
        loadComponent: () =>
          import('./pages/design-system/expression/bdl-motion-page.component').then(
            (m) => m.BdlMotionPageComponent,
          ),
        data: { title: 'Motion' },
      },
      {
        path: 'design-system/expression/transitions',
        loadComponent: () =>
          import('./pages/design-system/expression/bdl-transitions-page.component').then(
            (m) => m.BdlTransitionsPageComponent,
          ),
        data: { title: 'Transitions' },
      },
      {
        path: 'design-system/expression/timing',
        loadComponent: () =>
          import('./pages/design-system/expression/bdl-timing-page.component').then(
            (m) => m.BdlTimingPageComponent,
          ),
        data: { title: 'Timing' },
      },
      {
        path: 'design-system/content-design/overview',
        loadComponent: () =>
          import('./pages/design-system/content-design/bdl-content-design-overview-page.component').then(
            (m) => m.BdlContentDesignOverviewPageComponent,
          ),
        data: { title: 'Content design' },
      },
      {
        path: 'design-system/content-design/writing-for-users',
        loadComponent: () =>
          import('./pages/design-system/content-design/bdl-writing-for-users-page.component').then(
            (m) => m.BdlWritingForUsersPageComponent,
          ),
        data: { title: 'Writing for users' },
      },
      {
        path: 'design-system/content-design/product-voice',
        loadComponent: () =>
          import('./pages/design-system/content-design/bdl-product-voice-page.component').then(
            (m) => m.BdlProductVoicePageComponent,
          ),
        data: { title: 'Product voice' },
      },
      {
        path: 'design-system/content-design/product-tone',
        loadComponent: () =>
          import('./pages/design-system/content-design/bdl-product-tone-page.component').then(
            (m) => m.BdlProductTonePageComponent,
          ),
        data: { title: 'Product tone' },
      },
      {
        path: 'design-system/content-design/global-writing',
        loadComponent: () =>
          import('./pages/design-system/content-design/bdl-global-writing-page.component').then(
            (m) => m.BdlGlobalWritingPageComponent,
          ),
        data: { title: 'Global writing' },
      },
      {
        path: 'design-system/content-design/content-heuristics',
        loadComponent: () =>
          import('./pages/design-system/content-design/bdl-content-heuristics-page.component').then(
            (m) => m.BdlContentHeuristicsPageComponent,
          ),
        data: { title: 'Content heuristics' },
      },
      {
        path: 'design-system/content-design/acronyms',
        loadComponent: () =>
          import('./pages/design-system/content-design/bdl-acronyms-page.component').then(
            (m) => m.BdlAcronymsPageComponent,
          ),
        data: { title: 'Acronyms' },
      },
      {
        path: 'design-system/content-design/abbreviations',
        loadComponent: () =>
          import('./pages/design-system/content-design/bdl-abbreviations-page.component').then(
            (m) => m.BdlAbbreviationsPageComponent,
          ),
        data: { title: 'Abbreviations' },
      },
      {
        path: 'design-system/content-design/capitalization',
        loadComponent: () =>
          import('./pages/design-system/content-design/bdl-capitalization-page.component').then(
            (m) => m.BdlCapitalizationPageComponent,
          ),
        data: { title: 'Capitalization' },
      },
      {
        path: 'design-system/content-design/contractions',
        loadComponent: () =>
          import('./pages/design-system/content-design/bdl-contractions-page.component').then(
            (m) => m.BdlContractionsPageComponent,
          ),
        data: { title: 'Contractions' },
      },
      {
        path: 'design-system/content-design/dates',
        loadComponent: () =>
          import('./pages/design-system/content-design/bdl-dates-page.component').then(
            (m) => m.BdlDatesPageComponent,
          ),
        data: { title: 'Dates' },
      },
      {
        path: 'design-system/content-design/emojis',
        loadComponent: () =>
          import('./pages/design-system/content-design/bdl-emojis-page.component').then(
            (m) => m.BdlEmojisPageComponent,
          ),
        data: { title: 'Emojis' },
      },
      {
        path: 'design-system/content-design/map-annotations',
        loadComponent: () =>
          import('./pages/design-system/content-design/bdl-map-annotations-page.component').then(
            (m) => m.BdlMapAnnotationsPageComponent,
          ),
        data: { title: 'Map annotations' },
      },
      {
        path: 'design-system/content-design/error-messages',
        loadComponent: () =>
          import('./pages/design-system/content-design/bdl-error-messages-page.component').then(
            (m) => m.BdlErrorMessagesPageComponent,
          ),
        data: { title: 'Error messages' },
      },
      {
        path: 'design-system/content-design/text-messages',
        loadComponent: () =>
          import('./pages/design-system/content-design/bdl-text-messages-page.component').then(
            (m) => m.BdlTextMessagesPageComponent,
          ),
        data: { title: 'Text messages' },
      },
      {
        path: 'design-system/content-design/push-notifications',
        loadComponent: () =>
          import('./pages/design-system/content-design/bdl-push-notifications-page.component').then(
            (m) => m.BdlPushNotificationsPageComponent,
          ),
        data: { title: 'Push notifications' },
      },
      {
        path: 'design-system/content-design/ring-messages',
        loadComponent: () =>
          import('./pages/design-system/content-design/bdl-ring-messages-page.component').then(
            (m) => m.BdlRingMessagesPageComponent,
          ),
        data: { title: 'Ring messages' },
      },
      {
        path: 'design-system/content-design/money',
        loadComponent: () =>
          import('./pages/design-system/content-design/bdl-money-page.component').then(
            (m) => m.BdlMoneyPageComponent,
          ),
        data: { title: 'Money' },
      },
      {
        path: 'design-system/content-design/numbers',
        loadComponent: () =>
          import('./pages/design-system/content-design/bdl-numbers-page.component').then(
            (m) => m.BdlNumbersPageComponent,
          ),
        data: { title: 'Numbers' },
      },
      {
        path: 'design-system/content-design/punctuation',
        loadComponent: () =>
          import('./pages/design-system/content-design/bdl-punctuation-page.component').then(
            (m) => m.BdlPunctuationPageComponent,
          ),
        data: { title: 'Punctuation' },
      },
      {
        path: 'design-system/content-design/time',
        loadComponent: () =>
          import('./pages/design-system/content-design/bdl-time-page.component').then(
            (m) => m.BdlTimePageComponent,
          ),
        data: { title: 'Time' },
      },
      {
        path: 'design-system/product-inclusion/ability',
        loadComponent: () =>
          import('./pages/design-system/product-inclusion/bdl-pi-ability-page.component').then(
            (m) => m.BdlPiAbilityPageComponent,
          ),
        data: { title: 'Ability' },
      },
      {
        path: 'design-system/product-inclusion/race-and-ethnicity',
        loadComponent: () =>
          import('./pages/design-system/product-inclusion/bdl-pi-race-ethnicity-page.component').then(
            (m) => m.BdlPiRaceEthnicityPageComponent,
          ),
        data: { title: 'Race & Ethnicity' },
      },
      {
        path: 'design-system/product-inclusion/gender-and-sexuality',
        loadComponent: () =>
          import('./pages/design-system/product-inclusion/bdl-pi-gender-sexuality-page.component').then(
            (m) => m.BdlPiGenderSexualityPageComponent,
          ),
        data: { title: 'Gender & Sexuality' },
      },
      {
        path: 'design-system/product-inclusion/culture-and-religion',
        loadComponent: () =>
          import('./pages/design-system/product-inclusion/bdl-pi-culture-religion-page.component').then(
            (m) => m.BdlPiCultureReligionPageComponent,
          ),
        data: { title: 'Culture & Religion' },
      },
      {
        path: 'design-system/product-inclusion/socioeconomic-status',
        loadComponent: () =>
          import('./pages/design-system/product-inclusion/bdl-pi-socioeconomic-status-page.component').then(
            (m) => m.BdlPiSocioeconomicStatusPageComponent,
          ),
        data: { title: 'Socioeconomic Status' },
      },
      {
        path: 'design-system/product-inclusion/alternative-text',
        loadComponent: () =>
          import('./pages/design-system/product-inclusion/bdl-pi-alternative-text-page.component').then(
            (m) => m.BdlPiAlternativeTextPageComponent,
          ),
        data: { title: 'Alternative text' },
      },
      {
        path: 'design-system/product-inclusion/understanding-disability',
        loadComponent: () =>
          import('./pages/design-system/product-inclusion/bdl-pi-understanding-disability-page.component').then(
            (m) => m.BdlPiUnderstandingDisabilityPageComponent,
          ),
        data: { title: 'Understanding disability' },
      },
      {
        path: 'design-system/product-inclusion/a11y-first-process',
        loadComponent: () =>
          import('./pages/design-system/product-inclusion/bdl-pi-a11y-first-process-page.component').then(
            (m) => m.BdlPiA11yFirstProcessPageComponent,
          ),
        data: { title: 'A11y first process' },
      },
      {
        path: 'design-system/product-inclusion/mobile-screen-readers',
        loadComponent: () =>
          import('./pages/design-system/product-inclusion/bdl-pi-mobile-screen-readers-page.component').then(
            (m) => m.BdlPiMobileScreenReadersPageComponent,
          ),
        data: { title: 'Mobile screen readers' },
      },
      {
        path: 'design-system/product-inclusion/voiceover',
        loadComponent: () =>
          import('./pages/design-system/product-inclusion/bdl-pi-voiceover-page.component').then(
            (m) => m.BdlPiVoiceoverPageComponent,
          ),
        data: { title: 'VoiceOver' },
      },
      {
        path: 'design-system/product-inclusion/talkback',
        loadComponent: () =>
          import('./pages/design-system/product-inclusion/bdl-pi-talkback-page.component').then(
            (m) => m.BdlPiTalkbackPageComponent,
          ),
        data: { title: 'TalkBack' },
      },
      {
        path: 'design-system/product-inclusion/screen-reader-content',
        loadComponent: () =>
          import('./pages/design-system/product-inclusion/bdl-pi-screen-reader-content-page.component').then(
            (m) => m.BdlPiScreenReaderContentPageComponent,
          ),
        data: { title: 'Screen reader content' },
      },
      {
        path: 'design-system/product-inclusion/annotations',
        loadComponent: () =>
          import('./pages/design-system/product-inclusion/bdl-pi-annotations-page.component').then(
            (m) => m.BdlPiAnnotationsPageComponent,
          ),
        data: { title: 'Annotations' },
      },
      {
        path: 'design-system/product-inclusion/text-resizing',
        loadComponent: () =>
          import('./pages/design-system/product-inclusion/bdl-pi-text-resizing-page.component').then(
            (m) => m.BdlPiTextResizingPageComponent,
          ),
        data: { title: 'Text resizing' },
      },
      {
        path: 'document/action/button',
        loadComponent: () =>
          import('./pages/document/action/bdl-action-button-page.component').then(
            (m) => m.BdlActionButtonPageComponent,
          ),
        data: { title: 'Button' },
      },
      {
        path: 'document/action/button-dock',
        loadComponent: () =>
          import('./pages/document/action/bdl-action-button-dock-page.component').then(
            (m) => m.BdlActionButtonDockPageComponent,
          ),
        data: { title: 'Button dock' },
      },
      {
        path: 'document/action/button-group',
        loadComponent: () =>
          import('./pages/document/action/bdl-action-button-group-page.component').then(
            (m) => m.BdlActionButtonGroupPageComponent,
          ),
        data: { title: 'Button group' },
      },
      {
        path: 'document/action/link',
        loadComponent: () =>
          import('./pages/document/action/bdl-action-link-page.component').then(
            (m) => m.BdlActionLinkPageComponent,
          ),
        data: { title: 'Link' },
      },
      {
        path: 'document/action/sliding-button',
        loadComponent: () =>
          import('./pages/document/action/bdl-action-sliding-button-page.component').then(
            (m) => m.BdlActionSlidingButtonPageComponent,
          ),
        data: { title: 'Sliding button' },
      },
      {
        path: 'document/action/tile',
        loadComponent: () =>
          import('./pages/document/action/bdl-action-tile-page.component').then(
            (m) => m.BdlActionTilePageComponent,
          ),
        data: { title: 'Tile' },
      },
      {
        path: 'document/action/timed-button',
        loadComponent: () =>
          import('./pages/document/action/bdl-action-timed-button-page.component').then(
            (m) => m.BdlActionTimedButtonPageComponent,
          ),
        data: { title: 'Timed button' },
      },
      {
        path: 'document/input-control/check',
        loadComponent: () =>
          import('./pages/document/input-control/bdl-form-check-page.component').then(
            (m) => m.BdlFormCheckPageComponent,
          ),
        data: { title: 'Check' },
      },
      {
        path: 'document/input-control/date-picker',
        loadComponent: () =>
          import('./pages/document/input-control/bdl-form-date-picker-page.component').then(
            (m) => m.BdlFormDatePickerPageComponent,
          ),
        data: { title: 'Date picker' },
      },
      {
        path: 'document/input-control/file-upload',
        loadComponent: () =>
          import('./pages/document/input-control/bdl-form-file-upload-page.component').then(
            (m) => m.BdlFormFileUploadPageComponent,
          ),
        data: { title: 'File upload' },
      },
      {
        path: 'document/input-control/menu',
        loadComponent: () =>
          import('./pages/document/input-control/bdl-form-menu-page.component').then(
            (m) => m.BdlFormMenuPageComponent,
          ),
        data: { title: 'Menu' },
      },
      {
        path: 'document/input-control/pin-code',
        loadComponent: () =>
          import('./pages/document/input-control/bdl-form-pin-code-page.component').then(
            (m) => m.BdlFormPinCodePageComponent,
          ),
        data: { title: 'PIN code' },
      },
      {
        path: 'document/input-control/radio',
        loadComponent: () =>
          import('./pages/document/input-control/bdl-form-radio-page.component').then(
            (m) => m.BdlFormRadioPageComponent,
          ),
        data: { title: 'Radio' },
      },
      {
        path: 'document/input-control/segmented-control',
        loadComponent: () =>
          import('./pages/document/input-control/bdl-form-segmented-control-page.component').then(
            (m) => m.BdlFormSegmentedControlPageComponent,
          ),
        data: { title: 'Segmented control' },
      },
      {
        path: 'document/input-control/select',
        loadComponent: () =>
          import('./pages/document/input-control/bdl-form-select-page.component').then(
            (m) => m.BdlFormSelectPageComponent,
          ),
        data: { title: 'Select' },
      },
      {
        path: 'document/input-control/slider',
        loadComponent: () =>
          import('./pages/document/input-control/bdl-form-slider-page.component').then(
            (m) => m.BdlFormSliderPageComponent,
          ),
        data: { title: 'Slider' },
      },
      {
        path: 'document/input-control/star-rating',
        loadComponent: () =>
          import('./pages/document/input-control/bdl-form-star-rating-page.component').then(
            (m) => m.BdlFormStarRatingPageComponent,
          ),
        data: { title: 'Star rating' },
      },
      {
        path: 'document/input-control/stepper',
        loadComponent: () =>
          import('./pages/document/input-control/bdl-form-stepper-page.component').then(
            (m) => m.BdlFormStepperPageComponent,
          ),
        data: { title: 'Stepper' },
      },
      {
        path: 'document/input-control/switch',
        loadComponent: () =>
          import('./pages/document/input-control/bdl-form-switch-page.component').then(
            (m) => m.BdlFormSwitchPageComponent,
          ),
        data: { title: 'Switch' },
      },
      {
        path: 'document/input-control/text-field',
        loadComponent: () =>
          import('./pages/document/input-control/bdl-form-text-field-page.component').then(
            (m) => m.BdlFormTextFieldPageComponent,
          ),
        data: { title: 'Text field' },
      },
      {
        path: 'document/input-control/mask',
        loadComponent: () =>
          import('./pages/document/input-control/bdl-form-mask-page.component').then(
            (m) => m.BdlFormMaskPageComponent,
          ),
        data: { title: 'Mask' },
      },
      {
        path: 'document/input-control/time-picker',
        loadComponent: () =>
          import('./pages/document/input-control/bdl-form-time-picker-page.component').then(
            (m) => m.BdlFormTimePickerPageComponent,
          ),
        data: { title: 'Time picker' },
      },
      {
        path: 'document/data-display/accordion',
        loadComponent: () =>
          import('./pages/document/data-display/bdl-display-accordion-page.component').then(
            (m) => m.BdlDisplayAccordionPageComponent,
          ),
        data: { title: 'Accordion' },
      },
      {
        path: 'document/data-display/avatar',
        loadComponent: () =>
          import('./pages/document/data-display/bdl-display-avatar-page.component').then(
            (m) => m.BdlDisplayAvatarPageComponent,
          ),
        data: { title: 'Avatar' },
      },
      {
        path: 'document/data-display/badge',
        loadComponent: () =>
          import('./pages/document/data-display/bdl-display-badge-page.component').then(
            (m) => m.BdlDisplayBadgePageComponent,
          ),
        data: { title: 'Badge' },
      },
      {
        path: 'document/data-display/divider',
        loadComponent: () =>
          import('./pages/document/data-display/bdl-display-divider-page.component').then(
            (m) => m.BdlDisplayDividerPageComponent,
          ),
        data: { title: 'Divider' },
      },
      {
        path: 'document/data-display/draggable-list',
        loadComponent: () =>
          import('./pages/document/data-display/bdl-display-draggable-list-page.component').then(
            (m) => m.BdlDisplayDraggableListPageComponent,
          ),
        data: { title: 'Draggable list' },
      },
      {
        path: 'document/data-display/drawer',
        loadComponent: () =>
          import('./pages/document/data-display/bdl-display-drawer-page.component').then(
            (m) => m.BdlDisplayDrawerPageComponent,
          ),
        data: { title: 'Drawer' },
      },
      {
        path: 'document/data-display/empty-state',
        loadComponent: () =>
          import('./pages/document/data-display/bdl-display-empty-state-page.component').then(
            (m) => m.BdlDisplayEmptyStatePageComponent,
          ),
        data: { title: 'Empty state' },
      },
      {
        path: 'document/data-display/list-item',
        loadComponent: () =>
          import('./pages/document/data-display/bdl-display-list-item-page.component').then(
            (m) => m.BdlDisplayListItemPageComponent,
          ),
        data: { title: 'List item' },
      },
      {
        path: 'document/data-display/message-card',
        loadComponent: () =>
          import('./pages/document/data-display/bdl-display-message-card-page.component').then(
            (m) => m.BdlDisplayMessageCardPageComponent,
          ),
        data: { title: 'Message card' },
      },
      {
        path: 'document/data-display/placeholder',
        loadComponent: () =>
          import('./pages/document/data-display/bdl-display-placeholder-page.component').then(
            (m) => m.BdlDisplayPlaceholderPageComponent,
          ),
        data: { title: 'Placeholder' },
      },
      {
        path: 'document/data-display/popover',
        loadComponent: () =>
          import('./pages/document/data-display/bdl-display-popover-page.component').then(
            (m) => m.BdlDisplayPopoverPageComponent,
          ),
        data: { title: 'Popover' },
      },
      {
        path: 'document/data-display/progress-bar',
        loadComponent: () =>
          import('./pages/document/data-display/bdl-display-progress-bar-page.component').then(
            (m) => m.BdlDisplayProgressBarPageComponent,
          ),
        data: { title: 'Progress bar' },
      },
      {
        path: 'document/data-display/progress-circle',
        loadComponent: () =>
          import('./pages/document/data-display/bdl-display-progress-circle-page.component').then(
            (m) => m.BdlDisplayProgressCirclePageComponent,
          ),
        data: { title: 'Progress circle' },
      },
      {
        path: 'document/data-display/progress-steps',
        loadComponent: () =>
          import('./pages/document/data-display/bdl-display-progress-steps-page.component').then(
            (m) => m.BdlDisplayProgressStepsPageComponent,
          ),
        data: { title: 'Progress steps' },
      },
      {
        path: 'document/data-display/section-heading',
        loadComponent: () =>
          import('./pages/document/data-display/bdl-display-section-heading-page.component').then(
            (m) => m.BdlDisplaySectionHeadingPageComponent,
          ),
        data: { title: 'Section heading' },
      },
      {
        path: 'document/data-display/tag',
        loadComponent: () =>
          import('./pages/document/data-display/bdl-display-tag-page.component').then(
            (m) => m.BdlDisplayTagPageComponent,
          ),
        data: { title: 'Tag' },
      },
      {
        path: 'document/data-display/tooltip',
        loadComponent: () =>
          import('./pages/document/data-display/bdl-display-tooltip-page.component').then(
            (m) => m.BdlDisplayTooltipPageComponent,
          ),
        data: { title: 'Tooltip' },
      },
      {
        path: 'document/feedback-status/banner',
        loadComponent: () =>
          import('./pages/document/feedback-status/bdl-feedback-banner-page.component').then(
            (m) => m.BdlFeedbackBannerPageComponent,
          ),
        data: { title: 'Banner' },
      },
      {
        path: 'document/feedback-status/dialog',
        loadComponent: () =>
          import('./pages/document/feedback-status/bdl-feedback-dialog-page.component').then(
            (m) => m.BdlFeedbackDialogPageComponent,
          ),
        data: { title: 'Dialog' },
      },
      {
        path: 'document/feedback-status/snackbar',
        loadComponent: () =>
          import('./pages/document/feedback-status/bdl-feedback-snackbar-page.component').then(
            (m) => m.BdlFeedbackSnackbarPageComponent,
          ),
        data: { title: 'Snackbar' },
      },
      {
        path: 'document/feedback-status/system-banner',
        loadComponent: () =>
          import('./pages/document/feedback-status/bdl-feedback-system-banner-page.component').then(
            (m) => m.BdlFeedbackSystemBannerPageComponent,
          ),
        data: { title: 'System banner' },
      },
      {
        path: 'document/feedback-status/toast',
        loadComponent: () =>
          import('./pages/document/feedback-status/bdl-feedback-toast-page.component').then(
            (m) => m.BdlFeedbackToastPageComponent,
          ),
        data: { title: 'Toast' },
      },
      {
        path: 'document/surfaces/card',
        loadComponent: () =>
          import('./pages/document/surfaces/bdl-surfaces-card-page.component').then(
            (m) => m.BdlSurfacesCardPageComponent,
          ),
        data: { title: 'Card' },
      },
      {
        path: 'document/surfaces/modal-full-screen',
        loadComponent: () =>
          import('./pages/document/surfaces/bdl-surfaces-modal-full-screen-page.component').then(
            (m) => m.BdlSurfacesModalFullScreenPageComponent,
          ),
        data: { title: 'Modal full screen' },
      },
      {
        path: 'document/surfaces/sheet',
        loadComponent: () =>
          import('./pages/document/surfaces/bdl-surfaces-sheet-page.component').then(
            (m) => m.BdlSurfacesSheetPageComponent,
          ),
        data: { title: 'Sheet' },
      },
      {
        path: 'document/navigation/bottom-navigation',
        loadComponent: () =>
          import('./pages/document/navigation/bdl-nav-bottom-navigation-page.component').then(
            (m) => m.BdlNavBottomNavigationPageComponent,
          ),
        data: { title: 'Bottom navigation' },
      },
      {
        path: 'document/navigation/breadcrumbs',
        loadComponent: () =>
          import('./pages/document/navigation/bdl-nav-breadcrumbs-page.component').then(
            (m) => m.BdlNavBreadcrumbsPageComponent,
          ),
        data: { title: 'Breadcrumbs' },
      },
      {
        path: 'document/navigation/navigation-header',
        loadComponent: () =>
          import('./pages/document/navigation/bdl-nav-navigation-header-page.component').then(
            (m) => m.BdlNavNavigationHeaderPageComponent,
          ),
        data: { title: 'Navigation header' },
      },
      {
        path: 'document/navigation/page-controls',
        loadComponent: () =>
          import('./pages/document/navigation/bdl-nav-page-controls-page.component').then(
            (m) => m.BdlNavPageControlsPageComponent,
          ),
        data: { title: 'Page controls' },
      },
      {
        path: 'document/navigation/pagination',
        loadComponent: () =>
          import('./pages/document/navigation/bdl-nav-pagination-page.component').then(
            (m) => m.BdlNavPaginationPageComponent,
          ),
        data: { title: 'Pagination' },
      },
      {
        path: 'document/navigation/side-navigation',
        loadComponent: () =>
          import('./pages/document/navigation/bdl-nav-side-navigation-page.component').then(
            (m) => m.BdlNavSideNavigationPageComponent,
          ),
        data: { title: 'Side navigation' },
      },
      {
        path: 'document/navigation/tabs',
        loadComponent: () =>
          import('./pages/document/navigation/bdl-nav-tabs-page.component').then(
            (m) => m.BdlNavTabsPageComponent,
          ),
        data: { title: 'Tabs' },
      },
      {
        path: 'document/navigation/tree-view',
        loadComponent: () =>
          import('./pages/document/navigation/bdl-nav-tree-view-page.component').then(
            (m) => m.BdlNavTreeViewPageComponent,
          ),
        data: { title: 'Tree view' },
      },
      {
        path: 'document/data-and-tables/charts',
        loadComponent: () =>
          import('./pages/document/data-and-tables/bdl-data-charts-page.component').then(
            (m) => m.BdlDataChartsPageComponent,
          ),
        data: { title: 'Charts' },
      },
      {
        path: 'document/data-and-tables/data-table',
        loadComponent: () =>
          import('./pages/document/data-and-tables/bdl-data-table-page.component').then(
            (m) => m.BdlDataTablePageComponent,
          ),
        data: { title: 'Data table' },
      },
      {
        path: 'document/data-and-tables/table',
        loadComponent: () =>
          import('./pages/document/data-and-tables/bdl-data-table-flex-page.component').then(
            (m) => m.BdlDataTableFlexPageComponent,
          ),
        data: { title: 'Table' },
      },
      {
        path: 'design-system/:group/:page',
        loadComponent: () =>
          import('./pages/design-system/bdl-design-system-page.component').then(
            (m) => m.BdlDesignSystemPageComponent,
          ),
      },
      {
        path: 'document/:group/:page',
        loadComponent: () =>
          import('./pages/design-system/bdl-design-system-page.component').then(
            (m) => m.BdlDesignSystemPageComponent,
          ),
      },
    ],
  },
];
