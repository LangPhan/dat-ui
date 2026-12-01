'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RefreshCw } from 'lucide-react';
import { useKinoTheme } from '@/components/theme-provider';
import { useLocale } from '@/components/locale-provider';

export function SkeletonMorphCardDemo() {
  const { springTransition } = useKinoTheme();
  const { locale } = useLocale();
  const [loading, setLoading] = React.useState(false);

  const copy =
    locale === 'en'
      ? {
          synced: 'Synced 48 components',
          ready: 'Ready',
          desc: 'Morphs skeleton placeholders into live data without layout jump.',
          showData: 'Show loaded data',
          showSkeleton: 'Preview skeleton state',
        }
      : {
          synced: 'Đã đồng bộ 48 mẫu',
          ready: 'Sẵn sàng',
          desc: 'Chuyển khung xương sang dữ liệu thật không giật bố cục.',
          showData: 'Hiện dữ liệu thật',
          showSkeleton: 'Thử trạng thái Skeleton',
        };

  return (
    <div className="flex w-full max-w-[280px] flex-col gap-3">
      <motion.div
        layout
        transition={springTransition}
        className="min-h-[108px] rounded-2xl border border-border bg-surface p-3.5 shadow-2xs"
      >
        <AnimatePresence mode="wait" initial={false}>
          {loading ? (
            <motion.div
              key="skeleton"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-2.5"
            >
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 animate-pulse rounded-xl bg-surface-muted" />
                <div className="flex-1 space-y-1.5">
                  <div className="h-3 w-28 animate-pulse rounded bg-surface-muted" />
                  <div className="h-2.5 w-20 animate-pulse rounded bg-surface-muted" />
                </div>
              </div>
              <div className="h-3 w-full animate-pulse rounded bg-surface-muted" />
            </motion.div>
          ) : (
            <motion.div
              key="loaded"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={springTransition}
              className="space-y-2"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary font-mono text-xs font-bold text-primary-foreground">
                    DU
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-foreground">DAT Registry v2.5</p>
                    <p className="text-[11px] text-muted-foreground">{copy.synced}</p>
                  </div>
                </div>
                <span className="rounded-md bg-accent-soft px-2 py-0.5 font-mono text-[10px] font-semibold text-accent-foreground">
                  {copy.ready}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                {copy.desc}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <button
        type="button"
        onClick={() => setLoading((v) => !v)}
        className="inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-[var(--radius)] border border-border bg-surface px-3 text-xs font-medium text-foreground hover:bg-surface-muted"
      >
        <RefreshCw className="h-3.5 w-3.5 text-primary" />
        {loading ? copy.showData : copy.showSkeleton}
      </button>
    </div>
  );
}
