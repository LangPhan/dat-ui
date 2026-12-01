'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useKinoTheme } from '@/components/theme-provider';
import { useLocale } from '@/components/locale-provider';

const PAGES_VI = [
  'Trang 1: Tổng quan kiến trúc Registry',
  'Trang 2: Tối ưu chuyển động lò xo 60 FPS',
  'Trang 3: Thiết kế preset màu Sáng & Tối',
  'Trang 4: Công thái học vùng ngón cái',
];

const PAGES_EN = [
  'Page 1: Registry architecture overview',
  'Page 2: Tuning 60 FPS spring physics',
  'Page 3: Light & Dark color preset tokens',
  'Page 4: Thumb-zone mobile ergonomics',
];

export function AnimatedPaginationPillsDemo({ instanceId = 'page' }: { instanceId?: string }) {
  const { springTransition } = useKinoTheme();
  const { locale } = useLocale();
  const [page, setPage] = React.useState(0);

  const pages = locale === 'en' ? PAGES_EN : PAGES_VI;

  return (
    <div className="flex w-full max-w-[280px] flex-col items-center gap-3 rounded-[var(--radius)] border border-border bg-surface p-3.5">
      <p className="text-center text-xs font-medium text-foreground">
        {pages[page]}
      </p>

      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label={locale === 'en' ? 'Previous page' : 'Trang trước'}
          onClick={() => setPage((p) => (p === 0 ? pages.length - 1 : p - 1))}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-background text-foreground hover:bg-surface-muted"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
        </button>

        <div className="flex items-center gap-1.5 px-2">
          {pages.map((_, idx) => {
            const active = idx === page;
            return (
              <motion.button
                key={idx}
                type="button"
                layout
                aria-label={locale === 'en' ? `Go to page ${idx + 1}` : `Đi tới trang ${idx + 1}`}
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
          aria-label={locale === 'en' ? 'Next page' : 'Trang kế tiếp'}
          onClick={() => setPage((p) => (p + 1) % pages.length)}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-background text-foreground hover:bg-surface-muted"
        >
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
