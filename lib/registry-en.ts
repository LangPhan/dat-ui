export interface RegistryComponentEnTranslation {
  subtitle: string;
  description: string;
  mobileNote: string;
  props: Record<string, string>;
  sourceReplacements?: [string, string][];
}

export const REGISTRY_EN_TRANSLATIONS: Record<
  string,
  RegistryComponentEnTranslation
> = {
  'swipe-card-stack': {
    subtitle: 'Spring-physics swipeable card deck',
    description:
      'Stack cards that users can smoothly drag left or right with touch or button controls, rotating dynamically based on drag velocity.',
    mobileNote:
      'A 56px swipe offset threshold tuned for one-handed thumb gestures without blocking vertical page scroll.',
    props: {
      cards: 'Array of card items rendered in the swipe stack.',
      onCardChange: 'Callback fired whenever the top card changes.',
      springConfig: 'Custom Motion spring transition configuration.',
    },
    sourceReplacements: [
      ['<ArrowLeft className="h-3.5 w-3.5" /> Trái', '<ArrowLeft className="h-3.5 w-3.5" /> Left'],
      ['<RotateCcw className="h-3.5 w-3.5" /> Đặt lại', '<RotateCcw className="h-3.5 w-3.5" /> Reset'],
      ['Thẻ kế tiếp <ArrowRight className="h-3.5 w-3.5" />', 'Next card <ArrowRight className="h-3.5 w-3.5" />'],
    ],
  },
  'spring-bottom-sheet': {
    subtitle: 'Thumb-zone spring drawer',
    description:
      'Action sheet sliding from the bottom edge with elastic pull physics, a visual drag handle, and mobile-first >= 44px touch targets.',
    mobileNote:
      'Places primary action controls within the bottom 40% thumb zone with natural swipe-down dismissal.',
    props: {
      open: 'Controlled open/closed state of the bottom sheet.',
      onOpenChange: 'Callback fired when open state changes.',
      title: 'Heading displayed at the top of the bottom sheet.',
    },
    sourceReplacements: [
      ['aria-label="Đóng ngăn kéo"', 'aria-label="Close bottom sheet"'],
      ['aria-label="Đóng"', 'aria-label="Close"'],
    ],
  },
  'morphing-tabs': {
    subtitle: 'Smooth shared-layout tab switcher',
    description:
      'Segmented tab control that glides an elastic background pill between active tabs using Motion shared layoutId.',
    mobileNote:
      'Minimum 44px tap height with effortless horizontal scroll when many tabs are present.',
    props: {
      tabs: 'List of tab items containing id, label, and content.',
      value: 'Currently active tab ID.',
      onValueChange: 'Callback invoked when the user switches tabs.',
    },
  },
  'elastic-dock': {
    subtitle: 'Elastic magnification toolbar',
    description:
      'macOS-inspired navigation dock that smoothly magnifies icons on desktop pointer hover and bounces with spring physics on mobile taps.',
    mobileNote:
      'Falls back to tactile spring tap feedback on touch screens to prevent sticky hover states on iOS and Android.',
    props: {
      items: 'Navigation items with icon and label.',
      activeId: 'Currently selected dock item ID.',
      onSelect: 'Handler called when an item is selected.',
    },
    sourceReplacements: [
      ["{ id: 'home', label: 'Trang chủ', icon: Home },", "{ id: 'home', label: 'Home', icon: Home },"],
      ["{ id: 'layers', label: 'Khối UI', icon: Layers },", "{ id: 'layers', label: 'Blocks', icon: Layers },"],
      ["{ id: 'palette', label: 'Màu sắc', icon: Palette },", "{ id: 'palette', label: 'Themes', icon: Palette },"],
      ["{ id: 'motion', label: 'Chuyển động', icon: Sparkles },", "{ id: 'motion', label: 'Motion', icon: Sparkles },"],
      ["{ id: 'cli', label: 'Cài CLI', icon: Terminal },", "{ id: 'cli', label: 'CLI', icon: Terminal },"],
    ],
  },
  'magnetic-button': {
    subtitle: 'Multi-state magnetic action button',
    description:
      'Primary action button that subtly tracks cursor attraction, delivers crisp tap feedback, and transitions smoothly across idle, loading, and done states.',
    mobileNote:
      'Standard 44px touch height; pointer magnetism automatically stays dormant on touch devices.',
    props: {
      label: 'Default resting label displayed on the button.',
      successLabel: 'Confirmation label shown once the action completes.',
      onAction: 'Handler executed when the button is clicked.',
    },
    sourceReplacements: [
      ["label = 'Cài đặt vào dự án',", "label = 'Install to project',"],
      ["successLabel = 'Đã thêm thành công',", "successLabel = 'Added successfully',"],
      ['<Loader2 className="h-4 w-4 animate-spin" /> Đang xử lý...', '<Loader2 className="h-4 w-4 animate-spin" /> Installing...'],
    ],
  },
  'tactile-accordion': {
    subtitle: 'Silky collapsible disclosure list',
    description:
      'Layout-stable accordion powered by AnimatePresence with a smooth 180-degree chevron rotation and hairline borders.',
    mobileNote:
      'Full-width trigger rows with at least 48px height ensure accurate one-handed tapping.',
    props: {
      items: 'Array of accordion entries with title and body content.',
      defaultOpenId: 'ID of the initially expanded accordion item.',
    },
  },
  'number-ticker': {
    subtitle: 'Spring-interpolated number counter',
    description:
      'Animates numeric changes smoothly using Motion springs with tabular-nums alignment, ideal for pricing cards and wallets.',
    mobileNote:
      'Uses tabular-nums monospace digits to prevent horizontal jitter during live updates on narrow screens.',
    props: {
      value: 'Target numeric value to animate toward.',
      suffix: 'Optional unit suffix appended after the number (e.g. %, $, ms).',
    },
    sourceReplacements: [
      ["display.toLocaleString('vi-VN')", "display.toLocaleString('en-US')"],
    ],
  },
  'wallet-stack': {
    subtitle: 'Interactive stacked card wallet',
    description:
      'Inspired by Avara UI Wallet: themed cards nest in a compact stack and spring forward when tapped to inspect details.',
    mobileNote:
      'Each visible card header offers a clear 44px tap area without requiring pointer hover.',
    props: {
      cards: 'List of wallet card items rendered in the stack.',
      activeId: 'ID of the currently raised wallet card.',
    },
    sourceReplacements: [
      [
        "{ name: 'Thẻ Studio Pro', balance: '24.800.000 ₫', digits: '•• 4821', tone: 'bg-primary text-primary-foreground' },",
        "{ name: 'Studio Pro Card', balance: '$24,800', digits: '•• 4821', tone: 'bg-primary text-primary-foreground' },",
      ],
      [
        "{ name: 'Ngân sách Thiết kế', balance: '12.450.000 ₫', digits: '•• 9014', tone: 'bg-foreground text-background' },",
        "{ name: 'Design Budget', balance: '$12,450', digits: '•• 9014', tone: 'bg-foreground text-background' },",
      ],
      [
        "{ name: 'Quỹ Dự phòng', balance: '8.900.000 ₫', digits: '•• 3307', tone: 'bg-surface-muted text-foreground border border-border' },",
        "{ name: 'Reserve Fund', balance: '$8,900', digits: '•• 3307', tone: 'bg-surface-muted text-foreground border border-border' },",
      ],
    ],
  },
  'floating-action-menu': {
    subtitle: 'Spring-staggered floating action button',
    description:
      'Thumb-anchored FAB that fans out quick action pills with staggered spring motion, ideal for single-handed mobile workflows.',
    mobileNote:
      '48×48px primary trigger in the thumb zone paired with 40px+ pill targets.',
    props: {
      actions: 'Array of quick actions revealed when expanded.',
      onSelect: 'Callback invoked when an action item is tapped.',
    },
    sourceReplacements: [
      ["{ id: 'share', label: 'Chia sẻ liên kết', icon: Share2 },", "{ id: 'share', label: 'Share link', icon: Share2 },"],
      ["{ id: 'save', label: 'Lưu bộ sưu tập', icon: Bookmark },", "{ id: 'save', label: 'Save to collection', icon: Bookmark },"],
      ["{ id: 'alert', label: 'Bật thông báo', icon: Bell },", "{ id: 'alert', label: 'Enable alerts', icon: Bell },"],
    ],
  },
  'pull-to-refresh': {
    subtitle: 'Elastic pull-down feed refresh',
    description:
      'Interactive feed supporting vertical touch pull or button click to refresh items with a spinning indicator and staggered row entry.',
    mobileNote:
      'Caps elastic pull travel at 38px for a crisp native iOS and Android feel.',
    props: {
      onRefresh: 'Async callback invoked to fetch fresh feed items.',
      threshold: 'Minimum drag distance (px) needed to trigger refresh.',
    },
    sourceReplacements: [
      ['<span className="text-xs font-medium text-foreground">Hoạt động mới</span>', '<span className="text-xs font-medium text-foreground">Recent activity</span>'],
      ["{refreshing ? 'Đang tải...' : 'Làm mới'}", "{refreshing ? 'Loading...' : 'Refresh'}"],
    ],
  },
  'toast-stack': {
    subtitle: 'Spring-animated notification stack',
    description:
      'Stacked notifications powered by AnimatePresence layout that smoothly shift older items and slide out when dismissed.',
    mobileNote:
      'Limits visible stack to 3 concurrent toasts so small mobile screens stay unobstructed.',
    props: {
      toasts: 'Array of currently visible toast notifications.',
      onDismiss: 'Handler called when the user dismisses a toast.',
    },
    sourceReplacements: [
      ['aria-label="Đóng thông báo"', 'aria-label="Dismiss notification"'],
    ],
  },
  'spring-stepper': {
    subtitle: 'Directional multi-step progress flow',
    description:
      'Step-by-step navigator with a spring scaleX progress bar and directional left/right content transitions.',
    mobileNote:
      'Symmetrical Back/Next buttons at the bottom make rapid thumb progression effortless.',
    props: {
      steps: 'List of step objects with title and description.',
      activeStep: 'Currently active zero-based step index.',
    },
    sourceReplacements: [
      ['<ArrowLeft className="h-3.5 w-3.5" /> Trước', '<ArrowLeft className="h-3.5 w-3.5" /> Back'],
      [
        "{step === steps.length - 1 ? 'Làm lại' : 'Tiếp theo'} <ArrowRight className=\"h-3.5 w-3.5\" />",
        "{step === steps.length - 1 ? 'Restart' : 'Next'} <ArrowRight className=\"h-3.5 w-3.5\" />",
      ],
    ],
  },
  'slide-to-confirm': {
    subtitle: 'Accidental-tap-proof slide confirmation',
    description:
      'Motion drag confirmation rail with progressive track fill that prevents accidental taps on critical touch actions.',
    mobileNote:
      '44×44px circular handle requires > 62% travel or > 360px/s release velocity to commit.',
    props: {
      label: 'Instructional prompt shown across the track.',
      onConfirm: 'Callback executed once slid to completion.',
    },
    sourceReplacements: [
      ["label = 'Trượt để xác nhận',", "label = 'Slide to confirm',"],
      ["confirmedLabel = 'Đã xác nhận giao dịch',", "confirmedLabel = 'Transaction confirmed',"],
    ],
  },
  'swipe-action-row': {
    subtitle: 'Swipe-to-archive or delete list row',
    description:
      'Native-feeling list row supporting horizontal swipe to archive alongside accessible action buttons and instant undo.',
    mobileNote:
      'Applies touch-pan-y so vertical scrolling remains uninterrupted across long lists.',
    props: {
      title: 'Primary headline text for the row.',
      subtitle: 'Secondary summary line below the title.',
      onArchive: 'Callback fired when swiped past the archive threshold.',
    },
    sourceReplacements: [
      ['<Archive className="h-3.5 w-3.5" /> Lưu trữ', '<Archive className="h-3.5 w-3.5" /> Archive'],
    ],
  },
  'draggable-reorder-list': {
    subtitle: 'Drag-and-drop reorderable task list',
    description:
      'Reorder list items effortlessly using Motion Reorder.Group with subtle lift elevation and keyboard-accessible up/down controls.',
    mobileNote:
      'Combines direct touch dragging with 28px+ arrow buttons for reliable one-handed sorting.',
    props: {
      items: 'Array of reorderable items.',
      onReorder: 'Callback receiving the updated item order.',
    },
  },
  'dynamic-island': {
    subtitle: 'Layout-morphing live status pill',
    description:
      'Floating status pill that morphs seamlessly across compact, music, delivery, and call states via Motion spring layout.',
    mobileNote:
      'Compact top-edge footprint keeps core mobile content clear and readable.',
    props: {
      mode: 'Current active island mode.',
      onModeChange: 'Callback invoked when switching status modes.',
    },
    sourceReplacements: [
      ['<p className="text-[11px] opacity-75">Đang phát · 02:14</p>', '<p className="text-[11px] opacity-75">Now playing · 02:14</p>'],
    ],
  },
  'spring-command-palette': {
    subtitle: 'Shared-layout command launcher',
    description:
      'Instant command filter box with a fluid layoutId selection highlight and clear keyboard shortcut badges.',
    mobileNote:
      '38px+ tall result rows allow comfortable direct tapping on mobile screens.',
    props: {
      commands: 'List of searchable commands and keyboard shortcuts.',
      onExecute: 'Callback executed when a command is selected.',
    },
    sourceReplacements: [
      ['placeholder="Nhập lệnh nhanh..."', 'placeholder="Type a command..."'],
    ],
  },
  'segmented-wheel-picker': {
    subtitle: 'Smooth segmented slot selector',
    description:
      'Quick discrete value or time-slot picker featuring spring pill transitions and crisp tabular-nums typography.',
    mobileNote:
      'Scrolls smoothly horizontally on narrow viewports with 40px tall touch buttons.',
    props: {
      options: 'Selectable discrete string values.',
      value: 'Currently selected option value.',
      onChange: 'Callback fired when selection changes.',
    },
  },
  'expandable-nav-bar': {
    subtitle: 'Label-expanding mobile navigation bar',
    description:
      'Space-saving mobile nav bar that collapses inactive items to icons while smoothly expanding the active item label via Motion layout.',
    mobileNote:
      'Preserves full label clarity on 360px–390px viewports without crowding icons.',
    props: {
      items: 'Navigation destinations with icon and label.',
      activeId: 'Currently active destination ID.',
    },
    sourceReplacements: [
      ["{ id: 'home', label: 'Trang chủ', icon: Home },", "{ id: 'home', label: 'Home', icon: Home },"],
      ["{ id: 'explore', label: 'Khám phá', icon: Compass },", "{ id: 'explore', label: 'Explore', icon: Compass },"],
      ["{ id: 'saved', label: 'Đã lưu', icon: Heart },", "{ id: 'saved', label: 'Saved', icon: Heart },"],
      ["{ id: 'profile', label: 'Tài khoản', icon: User },", "{ id: 'profile', label: 'Profile', icon: User },"],
    ],
  },
  'tactile-switch': {
    subtitle: 'Spring toggle switch with status icon',
    description:
      'ARIA-compliant toggle switch powered by Motion layout springs, giving instant feedback via primary tint and state icons.',
    mobileNote:
      'Generous 56×32px track enables effortless one-tap thumb toggling.',
    props: {
      checked: 'Current boolean toggle state.',
      onCheckedChange: 'Callback fired when toggled.',
    },
  },
  'animated-otp-input': {
    subtitle: 'Spring-bouncing verification code input',
    description:
      '4-digit OTP input that auto-advances focus, adds subtle spring lift on entry, and triggers a numeric mobile keypad.',
    mobileNote:
      'Sets inputMode="numeric" so iOS/Android opens a large numeric pad with 44×48px digit cells.',
    props: {
      length: 'Number of OTP digit inputs (default 4).',
      onComplete: 'Callback fired once all digits are entered.',
    },
  },
  'spring-rating-bar': {
    subtitle: 'Bouncy 5-star rating selector',
    description:
      'Interactive 5-star picker with playful spring scale and tilt alongside AnimatePresence sentiment labels.',
    mobileNote:
      'Each star target is a 40×40px circle reacting immediately on tap without hover dependency.',
    props: {
      value: 'Current star rating from 1 to 5.',
      onChange: 'Callback invoked when a star is chosen.',
    },
  },
  'radial-progress-ring': {
    subtitle: 'Spring SVG pathLength progress ring',
    description:
      'Circular progress gauge animated smoothly with SVG pathLength, automatically inheriting active theme tokens and tabular numerals.',
    mobileNote:
      'Resolution-independent vector SVG with zero chart library overhead.',
    props: {
      percent: 'Completion percentage from 0 to 100.',
      label: 'Short caption rendered under the percentage.',
    },
    sourceReplacements: [
      ["label = 'Hoàn thành'", "label = 'Complete'"],
    ],
  },
  'flip-metric-card': {
    subtitle: 'Dual-sided 3D flipping metric card',
    description:
      'Metric card rotating 180° around the Y-axis with spring physics to tuck detailed breakdowns on the reverse face.',
    mobileNote:
      'Tap the 38px+ flip button directly to reveal deep stats without navigating away.',
    props: {
      front: 'Summary ReactNode displayed on the front face.',
      back: 'Detailed ReactNode revealed on the back face.',
    },
    sourceReplacements: [
      ["{flipped ? 'Mặt trước' : 'Lật mặt sau'}", "{flipped ? 'Front side' : 'Flip card'}"],
    ],
  },
  'hold-to-confirm': {
    subtitle: 'Press-and-hold security confirm button',
    description:
      'Confirmation button requiring a continuous 0.9s hold with a smooth scaleX progress fill to eliminate accidental taps.',
    mobileNote:
      '48px tall thumb-friendly button that cancels progress immediately if released early.',
    props: {
      holdMs: 'Minimum hold duration in milliseconds.',
      onConfirm: 'Callback invoked once the hold completes.',
    },
    sourceReplacements: [
      ["label = 'Nhấn giữ để mở khóa',", "label = 'Hold to unlock',"],
      ["confirmedLabel = 'Đã mở khóa bảo mật',", "confirmedLabel = 'Security unlocked',"],
    ],
  },
  'split-compare-slider': {
    subtitle: 'Interactive Light / Dark split comparator',
    description:
      'Before/After or Light/Dark comparison frame with a spring-interpolated divider controlled via touch or range input.',
    mobileNote:
      'Includes an accessible range track for smooth one-handed scrubbing without scroll conflict.',
    props: {
      defaultRatio: 'Initial left-pane percentage split (0–100).',
      leftContent: 'Content rendered inside the left clipped pane.',
      rightContent: 'Content rendered inside the right underlying pane.',
    },
  },
  'radial-thumb-menu': {
    subtitle: 'Thumb-arc radial action fan',
    description:
      'Center trigger fanning out satellite actions along natural (x, y) arc coordinates using spring motion.',
    mobileNote:
      'Each satellite action is 44×44px positioned within a comfortable 64px thumb radius.',
    props: {
      items: 'Array of satellite items with x and y offsets.',
      onSelect: 'Callback invoked when a radial action is tapped.',
    },
    sourceReplacements: [
      ["{ id: 'copy', label: 'Sao chép', icon: Copy, x: -58, y: -42 },", "{ id: 'copy', label: 'Copy', icon: Copy, x: -58, y: -42 },"],
      ["{ id: 'save', label: 'Lưu mẫu', icon: Bookmark, x: 0, y: -64 },", "{ id: 'save', label: 'Save', icon: Bookmark, x: 0, y: -64 },"],
      ["{ id: 'share', label: 'Chia sẻ', icon: Share2, x: 58, y: -42 },", "{ id: 'share', label: 'Share', icon: Share2, x: 58, y: -42 },"],
    ],
  },
  'floating-pip-card': {
    subtitle: '4-corner snapping Picture-in-Picture card',
    description:
      'Compact floating window that snaps smoothly across all four corners and expands/collapses using Motion layout springs.',
    mobileNote:
      'Maintains safe corner insets on small viewports with single-tap expand/collapse.',
    props: {
      defaultCorner: 'Initial anchor corner for the PiP card.',
      expanded: 'Collapsed or expanded card state.',
    },
  },
  'elastic-range-slider': {
    subtitle: 'Responsive spring value slider',
    description:
      '0–100% slider with a spring-animated fill bar, scaling value badge on press, and quick preset stop buttons.',
    mobileNote:
      '32px tall touch hit area along the slider rail makes thumb dragging effortless.',
    props: {
      value: 'Current numeric value from 0 to 100.',
      onChange: 'Callback fired when dragged or tapped at a stop.',
    },
    sourceReplacements: [
      ['<span className="font-medium text-foreground">Mức phản hồi</span>', '<span className="font-medium text-foreground">Haptic level</span>'],
    ],
  },
  'tilt-parallax-card': {
    subtitle: '3D spatial tilt parallax card',
    description:
      'Content card that tilts along rotateX and rotateY springs on hover or preset orientation taps for tactile depth.',
    mobileNote:
      'Includes Left / Center / Right quick tilt presets for touch devices without a hover cursor.',
    props: {
      maxTilt: 'Maximum tilt angle in degrees (default 16°).',
      children: 'Content rendered inside the 3D surface card.',
    },
  },
  'peek-preview-card': {
    subtitle: 'Expandable quick-peek action card',
    description:
      'Compact notification card that smoothly expands inline action choices via Motion layout without leaving context.',
    mobileNote:
      'Keeps preview and quick selection inside one compact container on mobile.',
    props: {
      title: 'Primary heading shown in the card header.',
      options: 'Quick choices revealed when expanded.',
    },
    sourceReplacements: [
      ["{open ? 'Thu gọn' : 'Xem nhanh'}", "{open ? 'Collapse' : 'Quick peek'}"],
    ],
  },
  'rotary-dial-control': {
    subtitle: 'Spring-snapping rotary mode dial',
    description:
      'Rotary control knob snapping cleanly to preset angles via Motion springs, paired with precise +/- step buttons.',
    mobileNote:
      'Side +/- buttons at 32px+ provide reliable step switching on touch screens.',
    props: {
      angles: 'List of rotation angles corresponding to each step.',
      activeIndex: 'Currently selected step index.',
    },
  },
  'animated-breadcrumb-trail': {
    subtitle: 'Shared-layout breadcrumb trail',
    description:
      'Multi-level breadcrumb navigation with a fluid shared-layout accent highlight gliding between active trail nodes.',
    mobileNote:
      'Automatically scrolls horizontally with whitespace-nowrap on narrow screens.',
    props: {
      items: 'Array of breadcrumb navigation levels.',
      activeId: 'ID of the currently active breadcrumb node.',
    },
  },
  'scroll-spy-toc': {
    subtitle: 'Vertical TOC rail with sliding indicator',
    description:
      'Documentation table-of-contents list with a vertical indicator bar gliding smoothly via Motion layoutId.',
    mobileNote:
      '32px+ row height ensures crisp touch accuracy when jumping across sections.',
    props: {
      sections: 'Array of section headings in the document.',
      activeId: 'ID of the currently active section.',
    },
  },
  'morphing-search-bar': {
    subtitle: 'Expandable search pill with quick tags',
    description:
      'Compact search trigger that morphs smoothly into a full input bar with quick keyword suggestions when tapped.',
    mobileNote:
      'Saves precious header width on mobile and expands only while actively searching.',
    props: {
      placeholder: 'Placeholder text inside the expanded input.',
      suggestions: 'Quick-select keyword chips shown below the input.',
    },
    sourceReplacements: [
      ["placeholder = 'Gõ tên component...'", "placeholder = 'Type component name...'"],
      ['Tìm nhanh...', 'Quick search...'],
    ],
  },
  'filter-chip-carousel': {
    subtitle: 'Scrollable filter chips with counters',
    description:
      'Horizontal pill filter bar with tabular-nums item counters and a shared-layout active pill transition.',
    mobileNote:
      'Scrolls naturally horizontally with one thumb without causing page-level overflow.',
    props: {
      chips: 'Array of filter chips with label and count.',
      activeId: 'ID of the currently selected filter chip.',
    },
  },
  'animated-pagination-pills': {
    subtitle: 'Spring-expanding pagination pills',
    description:
      'Page indicator dots that morph smoothly from a 10px circle to a 28px pill for the active page via Motion springs.',
    mobileNote:
      'Includes 32×32px Previous/Next step buttons for reliable touch paging.',
    props: {
      total: 'Total number of pages.',
      page: 'Zero-based index of the current page.',
      onPageChange: 'Callback invoked when the page changes.',
    },
    sourceReplacements: [
      ['`Trang ${idx + 1}`', '`Page ${idx + 1}`'],
    ],
  },
  'nested-tree-nav': {
    subtitle: 'File tree explorer with sliding highlight',
    description:
      'Hierarchical file tree navigation suited for documentation or file pickers, featuring a fluid layoutId active row highlight.',
    mobileNote:
      'Generous 34px+ row height prevents mis-taps in nested file lists.',
    props: {
      files: 'List of file items inside the folder branch.',
      selectedId: 'ID of the currently open file.',
    },
  },
  'floating-toolbar-pill': {
    subtitle: 'Floating mode-switching pill toolbar',
    description:
      'Floating pill toolbar combining icons and labels to toggle between Preview, Source, and Tokens with spring responsiveness.',
    mobileNote:
      'Compact footprint sits cleanly above virtual keyboards or bottom edges.',
    props: {
      tools: 'Array of toolbar mode items.',
      activeId: 'ID of the currently active mode.',
    },
  },
  'story-progress-bars': {
    subtitle: 'Story-style segmented progress header',
    description:
      'Top-anchored segmented progress bars paired with smooth slide content transitions for mobile onboarding flows.',
    mobileNote:
      'Prev/Next controls sit within comfortable thumb reach for quick step browsing.',
    props: {
      stories: 'List of story slide items.',
      activeIndex: 'Zero-based index of the active story slide.',
    },
  },
  'spring-bar-sparkline': {
    subtitle: 'Spring-animated mini bar sparkline',
    description:
      'Compact bar chart that smoothly animates column heights with spring physics when toggling between 7-day and 30-day windows.',
    mobileNote:
      'Zero heavy chart dependencies; fits cleanly inside compact mobile stat cards.',
    props: {
      values: 'Array of column height percentages (0–100).',
      label: 'Header title displayed on the chart card.',
    },
  },
  'audio-waveform-pill': {
    subtitle: 'Live reactive audio waveform pill',
    description:
      'Voice memo or playback pill with spring-animated waveform bars that respond smoothly between recording and paused states.',
    mobileNote:
      '36×36px circular record/stop control sits right at the left edge for one-tap access.',
    props: {
      active: 'Whether audio recording or playback is active.',
      onToggle: 'Handler toggling the waveform active state.',
    },
  },
  'skeleton-morph-card': {
    subtitle: 'Skeleton-to-content layout morph card',
    description:
      'Card container that cross-fades cleanly between loading shimmer skeletons and hydrated content with AnimatePresence.',
    mobileNote:
      'Locks minimum height to prevent layout shifts (CLS) on slower mobile connections.',
    props: {
      loading: 'Shows skeleton placeholders while data is loading.',
      children: 'Hydrated card content shown once loaded.',
    },
  },
  'password-strength-meter': {
    subtitle: '4-bar spring password strength meter',
    description:
      'Password input coupled with a 4-segment scaleX spring meter and live strength badge updating on every keystroke.',
    mobileNote:
      'Clear show/hide toggle lets users verify characters easily on touch keyboards.',
    props: {
      value: 'Current password string being evaluated.',
      onChange: 'Callback invoked as the user types.',
    },
  },
  'morphing-tag-input': {
    subtitle: 'Layout-morphing tech tag selector',
    description:
      'Interactive tag chip list allowing fast toggle selection with automatic layout reflow via Motion layout and popLayout.',
    mobileNote:
      'Each chip is at least 34px tall with generous spacing for rapid multi-selection.',
    props: {
      tags: 'Complete list of selectable tag labels.',
      selected: 'Currently active tag labels.',
    },
  },
  'live-presence-avatar-group': {
    subtitle: 'Expandable live presence avatar stack',
    description:
      'Overlapping stack of active team avatars that springs apart cleanly on tap to inspect individual members.',
    mobileNote:
      'Saves horizontal header width on mobile and expands with a single tap.',
    props: {
      members: 'Array of currently online team members.',
      expanded: 'Whether avatars are stacked or expanded apart.',
    },
  },
  'countdown-flip-clock': {
    subtitle: 'Directional sliding countdown clock',
    description:
      'Countdown display with directional vertical digit slides using AnimatePresence popLayout and tabular numerals.',
    mobileNote:
      'Large 64×64px digit tiles stay crisp and jitter-free as seconds update.',
    props: {
      minutes: 'Minutes value displayed.',
      seconds: 'Seconds value displayed.',
    },
  },
  'morphing-upload-dropzone': {
    subtitle: '3-phase morphing upload dropzone',
    description:
      'File dropzone that transitions smoothly across idle selection, animated upload progress bar, and completion badge.',
    mobileNote:
      'Centered sample file action button supports effortless one-handed testing.',
    props: {
      onUpload: 'Async handler processing the file upload.',
      accept: 'Allowed file extension filter (e.g. .json).',
    },
    sourceReplacements: [
      ['<CloudUpload className="h-5 w-5 text-primary" /> Chọn tệp tải lên', '<CloudUpload className="h-5 w-5 text-primary" /> Choose file to upload'],
      ['<CheckCircle2 className="h-4 w-4" /> Đã tải hoàn tất', '<CheckCircle2 className="h-4 w-4" /> Upload complete'],
    ],
  },
};
