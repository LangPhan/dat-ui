'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useKinoTheme } from '@/components/theme-provider';

const PAGES = [
  'Trang 1: Tổng quan kiến trúc Registry',
  'Trang 2: Tối ưu chuyển động lò xo 60 FPS',
  'Trang 3: Thiết kế preset màu Sáng & Tối',
  'Trang 4: Công thái học vùng ngón cái',
];

export function AnimatedPaginationPillsDemo({ instanceId = 'page' }: { instanceId?: string }) {
  const { springTransition } = useKinoTheme();
  const [page, setPage] = React.useState(0);

  return (
    <div className="flex w-full max-w-[280px] flex-col items-center gap-3 rounded-[var(--radius)] border border-border bg-surface p-3.5">
      <p className="text-center text-xs font-medium text-foreground">
        {PAGES[page]}
      </p>

      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label="Trang trước"
          onClick={() => setPage((p) => (p === 0 ? PAGES.length - 1 : p - 1))}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-background text-foreground hover:bg-surface-muted"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
        </button>

        <div className="flex items-center gap-1.5 px-2">
          {PAGES.map((_, idx) => {
            const active = idx === page;
            return (
              <motion.button
                key={idx}
                type="button"
                layout
                aria-label={`Đi tới trang ${idx + 1}`}
                aria-current={active ? 'page' : undefined}
                onClick={() => setPage(idx)}
                animate={{ width: active ? 28 : 10 }}
                transition={springTransition}
                className={`h-2.5 rounded-full transition-colors ${
                  active ? 'bg-primary' : 'bg-border hover:bg-muted-foreground'
                }`}
              />
            );
          })}
        </div>

        <button
          type="button"
          aria-label="Trang kế tiếp"
          onClick={() => setPage((p) => (p + 1) % PAGES.length)}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-background text-foreground hover:bg-surface-muted"
        >
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
