'use client';

import * as React from 'react';
import { SwipeCardStack } from './swipe-card-stack';
import { SpringBottomSheetDemo } from './spring-bottom-sheet';
import { MorphingTabsDemo } from './morphing-tabs';
import { ElasticDockDemo } from './elastic-dock';
import { MagneticButtonDemo } from './magnetic-button';
import { TactileAccordionDemo } from './tactile-accordion';
import { NumberTickerDemo } from './number-ticker';
import { WalletStackDemo } from './wallet-stack';
import { FloatingActionMenuDemo } from './floating-action-menu';
import { PullToRefreshDemo } from './pull-to-refresh';
import { ToastStackDemo } from './toast-stack';
import { SpringStepperDemo } from './spring-stepper';
import { SlideToConfirmDemo } from './slide-to-confirm';
import { SwipeActionRowDemo } from './swipe-action-row';
import { DraggableReorderListDemo } from './draggable-reorder-list';
import { DynamicIslandDemo } from './dynamic-island';
import { SpringCommandPaletteDemo } from './spring-command-palette';
import { SegmentedWheelPickerDemo } from './segmented-wheel-picker';
import { ExpandableNavBarDemo } from './expandable-nav-bar';
import { TactileSwitchDemo } from './tactile-switch';
import { AnimatedOtpInputDemo } from './animated-otp-input';
import { SpringRatingBarDemo } from './spring-rating-bar';
import { RadialProgressRingDemo } from './radial-progress-ring';
import { FlipMetricCardDemo } from './flip-metric-card';
import { HoldToConfirmDemo } from './hold-to-confirm';
import { SplitCompareSliderDemo } from './split-compare-slider';
import { RadialThumbMenuDemo } from './radial-thumb-menu';
import { FloatingPipCardDemo } from './floating-pip-card';
import { ElasticRangeSliderDemo } from './elastic-range-slider';
import { TiltParallaxCardDemo } from './tilt-parallax-card';
import { PeekPreviewCardDemo } from './peek-preview-card';
import { RotaryDialControlDemo } from './rotary-dial-control';
import { AnimatedBreadcrumbTrailDemo } from './animated-breadcrumb-trail';
import { ScrollSpyTocDemo } from './scroll-spy-toc';
import { MorphingSearchBarDemo } from './morphing-search-bar';
import { FilterChipCarouselDemo } from './filter-chip-carousel';
import { AnimatedPaginationPillsDemo } from './animated-pagination-pills';
import { NestedTreeNavDemo } from './nested-tree-nav';
import { FloatingToolbarPillDemo } from './floating-toolbar-pill';
import { StoryProgressBarsDemo } from './story-progress-bars';
import { SpringBarSparklineDemo } from './spring-bar-sparkline';
import { AudioWaveformPillDemo } from './audio-waveform-pill';
import { SkeletonMorphCardDemo } from './skeleton-morph-card';
import { PasswordStrengthMeterDemo } from './password-strength-meter';
import { MorphingTagInputDemo } from './morphing-tag-input';
import { LivePresenceAvatarGroupDemo } from './live-presence-avatar-group';
import { CountdownFlipClockDemo } from './countdown-flip-clock';
import { MorphingUploadDropzoneDemo } from './morphing-upload-dropzone';

export function RegistryDemoRenderer({
  slug,
  instanceId = 'grid',
}: {
  slug: string;
  instanceId?: string;
}) {
  switch (slug) {
    case 'swipe-card-stack':
      return <SwipeCardStack />;
    case 'spring-bottom-sheet':
      return <SpringBottomSheetDemo />;
    case 'morphing-tabs':
      return <MorphingTabsDemo instanceId={instanceId} />;
    case 'elastic-dock':
      return <ElasticDockDemo />;
    case 'magnetic-button':
      return <MagneticButtonDemo />;
    case 'tactile-accordion':
      return <TactileAccordionDemo />;
    case 'number-ticker':
      return <NumberTickerDemo />;
    case 'wallet-stack':
      return <WalletStackDemo />;
    case 'floating-action-menu':
      return <FloatingActionMenuDemo />;
    case 'pull-to-refresh':
      return <PullToRefreshDemo />;
    case 'toast-stack':
      return <ToastStackDemo />;
    case 'spring-stepper':
      return <SpringStepperDemo />;
    case 'slide-to-confirm':
      return <SlideToConfirmDemo />;
    case 'swipe-action-row':
      return <SwipeActionRowDemo />;
    case 'draggable-reorder-list':
      return <DraggableReorderListDemo />;
    case 'dynamic-island':
      return <DynamicIslandDemo />;
    case 'spring-command-palette':
      return <SpringCommandPaletteDemo instanceId={instanceId} />;
    case 'segmented-wheel-picker':
      return <SegmentedWheelPickerDemo instanceId={instanceId} />;
    case 'expandable-nav-bar':
      return <ExpandableNavBarDemo instanceId={instanceId} />;
    case 'tactile-switch':
      return <TactileSwitchDemo />;
    case 'animated-otp-input':
      return <AnimatedOtpInputDemo />;
    case 'spring-rating-bar':
      return <SpringRatingBarDemo />;
    case 'radial-progress-ring':
      return <RadialProgressRingDemo />;
    case 'flip-metric-card':
      return <FlipMetricCardDemo />;
    case 'hold-to-confirm':
      return <HoldToConfirmDemo />;
    case 'split-compare-slider':
      return <SplitCompareSliderDemo />;
    case 'radial-thumb-menu':
      return <RadialThumbMenuDemo />;
    case 'floating-pip-card':
      return <FloatingPipCardDemo />;
    case 'elastic-range-slider':
      return <ElasticRangeSliderDemo />;
    case 'tilt-parallax-card':
      return <TiltParallaxCardDemo />;
    case 'peek-preview-card':
      return <PeekPreviewCardDemo />;
    case 'rotary-dial-control':
      return <RotaryDialControlDemo />;
    case 'animated-breadcrumb-trail':
      return <AnimatedBreadcrumbTrailDemo instanceId={instanceId} />;
    case 'scroll-spy-toc':
      return <ScrollSpyTocDemo instanceId={instanceId} />;
    case 'morphing-search-bar':
      return <MorphingSearchBarDemo />;
    case 'filter-chip-carousel':
      return <FilterChipCarouselDemo instanceId={instanceId} />;
    case 'animated-pagination-pills':
      return <AnimatedPaginationPillsDemo instanceId={instanceId} />;
    case 'nested-tree-nav':
      return <NestedTreeNavDemo instanceId={instanceId} />;
    case 'floating-toolbar-pill':
      return <FloatingToolbarPillDemo instanceId={instanceId} />;
    case 'story-progress-bars':
      return <StoryProgressBarsDemo />;
    case 'spring-bar-sparkline':
      return <SpringBarSparklineDemo />;
    case 'audio-waveform-pill':
      return <AudioWaveformPillDemo />;
    case 'skeleton-morph-card':
      return <SkeletonMorphCardDemo />;
    case 'password-strength-meter':
      return <PasswordStrengthMeterDemo />;
    case 'morphing-tag-input':
      return <MorphingTagInputDemo />;
    case 'live-presence-avatar-group':
      return <LivePresenceAvatarGroupDemo />;
    case 'countdown-flip-clock':
      return <CountdownFlipClockDemo />;
    case 'morphing-upload-dropzone':
      return <MorphingUploadDropzoneDemo />;
    default:
      return null;
  }
}
