'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useKinoTheme } from '@/components/theme-provider';

const STORIES = [
  { title: '01. Thiết lập Registry', desc: 'Khai báo @dat-ui trong components.json' },
  { title: '02. Chọn Preset Màu', desc: 'Áp dụng bảng màu đạt chuẩn WCAG AA' },
  { title: '03. Cài đặt Component', desc: 'Chạy lệnh npx shadcn add tức thì' },
];

export function StoryProgressBarsDemo() {
  const { springTransition } = useKinoTheme();
  const [index, setIndex] = React.useState(0);

  return (
    <div className="flex w-full max-w-[280px] flex-col gap-3 rounded-2xl border border-border bg-surface p-4 shadow-xs">
      {/* Segmented progress header */}
      <div className="grid grid-cols-3 gap-1.5">
        {STORIES.map((_, idx) => {
          const filled = idx <= index;
          return (
            <div key={idx} className="h-1.5 overflow-hidden rounded-full bg-surface-muted">
              <motion.div
                initial={false}
                animate={{ scaleX: filled ? 1 : 0 }}
                transition={springTransition}
                className="h-full origin-left rounded-full bg-primary"
              />
            </div>
          );
        })}
      </div>

      <div className="min-h-[54px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
          >
            <p className="text-xs font-semibold text-foreground">{STORIES[index].title}</p>
            <p className="mt-1 text-[11px] text-muted-foreground">{STORIES[index].desc}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => setIndex((i) => (i === 0 ? STORIES.length - 1 : i - 1))}
          className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-border bg-background px-2.5 text-xs font-medium text-foreground hover:bg-surface-muted"
        >
          <ChevronLeft className="h-3.5 w-3.5" /> Trước
        </button>
        <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
          {index + 1} / {STORIES.length}
        </span>
        <button
          type="button"
          onClick={() => setIndex((i) => (i + 1) % STORIES.length)}
          className="inline-flex min-h-[34px] items-center gap-1 rounded-lg bg-primary px-2.5 text-xs font-medium text-primary-foreground"
        >
          Tiếp <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
