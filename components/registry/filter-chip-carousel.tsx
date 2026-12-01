'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { useKinoTheme } from '@/components/theme-provider';
import { useLocale } from '@/components/locale-provider';

const CHIPS_VI = [
  { id: 'all', label: 'Tất cả', count: 48 },
  { id: 'spring', label: 'Spring 60fps', count: 22 },
  { id: 'touch', label: 'Chạm 44px', count: 16 },
  { id: 'theme', label: 'Preset màu', count: 10 },
];

const CHIPS_EN = [
  { id: 'all', label: 'All', count: 48 },
  { id: 'spring', label: 'Spring 60fps', count: 22 },
  { id: 'touch', label: '44px Touch', count: 16 },
  { id: 'theme', label: 'Presets', count: 10 },
];

export function FilterChipCarouselDemo({ instanceId = 'chip' }: { instanceId?: string }) {
  const { springTransition } = useKinoTheme();
  const { locale } = useLocale();
  const [selected, setSelected] = React.useState('spring');

  const chips = locale === 'en' ? CHIPS_EN : CHIPS_VI;
  const activeChip = chips.find((c) => c.id === selected) ?? chips[0];

  return (
    <div className="flex w-full max-w-[290px] flex-col gap-3 rounded-[var(--radius)] border border-border bg-surface p-3.5">
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {chips.map((chip) => {
          const isSelected = chip.id === selected;
          return (
            <button
              key={chip.id}
              type="button"
              onClick={() => setSelected(chip.id)}
              className="relative z-10 inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-full px-3 text-xs font-medium whitespace-nowrap"
            >
              {isSelected && (
                <motion.span
                  layoutId={`chip-bg-${instanceId}`}
                  transition={springTransition}
                  className="absolute inset-0 -z-10 rounded-full bg-primary"
                />
              )}
              <span
                className={
                  isSelected ? 'text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
                }
              >
                {chip.label}
              </span>
              <span
                className={`rounded-full px-1.5 py-0.2 font-mono text-[10px] tabular-nums ${
                  isSelected
                    ? 'bg-primary-foreground/20 text-primary-foreground'
                    : 'bg-surface-muted text-muted-foreground'
                }`}
              >
                {chip.count}
              </span>
            </button>
          );
        })}
      </div>

      <p className="text-center text-xs text-muted-foreground">
        {locale === 'en' ? (
          <>
            Filtering <strong className="font-semibold text-foreground">{activeChip.count} items</strong> in {activeChip.label}
          </>
        ) : (
          <>
            Đang lọc <strong className="font-semibold text-foreground">{activeChip.count} mẫu</strong> thuộc nhóm {activeChip.label}
          </>
        )}
      </p>
    </div>
  );
}
