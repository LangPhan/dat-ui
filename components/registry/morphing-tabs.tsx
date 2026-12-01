'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useKinoTheme } from '@/components/theme-provider';
import { useLocale } from '@/components/locale-provider';

const TABS_VI = [
  {
    id: 'motion',
    label: 'Chuyển động',
    detail: 'Dùng layoutId chuyển nền mượt 60 FPS không tính toán lại bố cục.',
  },
  {
    id: 'touch',
    label: 'Di động',
    detail: 'Chiều cao tối thiểu 44px giúp thao tác bằng ngón cái chuẩn xác.',
  },
  {
    id: 'tokens',
    label: 'Preset màu',
    detail: 'Kế thừa trực tiếp biến CSS --surface và --primary của dự án.',
  },
];

const TABS_EN = [
  {
    id: 'motion',
    label: 'Motion',
    detail: 'Uses layoutId to glide the active pill at 60 FPS without layout thrash.',
  },
  {
    id: 'touch',
    label: 'Mobile',
    detail: 'Minimum 44px touch height makes one-handed thumb taps effortless.',
  },
  {
    id: 'tokens',
    label: 'Presets',
    detail: 'Inherits semantic --surface and --primary CSS tokens automatically.',
  },
];

export function MorphingTabsDemo({ instanceId = 'card' }: { instanceId?: string }) {
  const { springTransition } = useKinoTheme();
  const { locale } = useLocale();
  const [activeId, setActiveId] = React.useState('motion');
  const tabs = locale === 'en' ? TABS_EN : TABS_VI;
  const current = tabs.find((tab) => tab.id === activeId) ?? tabs[0];

  return (
    <div className="w-full max-w-[300px] space-y-3">
      <div
        role="tablist"
        aria-label={locale === 'en' ? 'Morphing Tabs features' : 'Tính năng Morphing Tabs'}
        className="relative flex w-full items-center gap-1 rounded-[var(--radius)] border border-border bg-surface-muted p-1"
      >
        {tabs.map((tab) => {
          const isSelected = tab.id === activeId;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveId(tab.id)}
              className="relative z-10 min-h-[40px] flex-1 px-2.5 text-xs font-medium whitespace-nowrap transition-colors"
            >
              {isSelected && (
                <motion.span
                  layoutId={`morphing-tab-pill-${instanceId}`}
                  transition={springTransition}
                  className="absolute inset-0 -z-10 rounded-[calc(var(--radius)-4px)] border border-border/70 bg-surface shadow-xs"
                />
              )}
              <span className={isSelected ? 'text-foreground' : 'text-muted-foreground'}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={`${locale}-${current.id}`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.16 }}
          className="rounded-[var(--radius)] border border-border bg-surface p-3.5 text-xs leading-relaxed text-muted-foreground"
        >
          {current.detail}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
