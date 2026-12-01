'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { RefreshCw } from 'lucide-react';
import { useKinoTheme } from '@/components/theme-provider';
import { useLocale } from '@/components/locale-provider';

const FEED_BATCHES_VI = [
  [
    { id: 'f1', title: 'Cập nhật @dat-ui/wallet-stack', time: 'Vừa xong' },
    { id: 'f2', title: 'Tối ưu spring cho iOS Safari', time: '2 phút trước' },
  ],
  [
    { id: 'f3', title: 'Thêm bộ màu Amber Atelier', time: 'Vừa xong' },
    { id: 'f4', title: 'Hỗ trợ Tailwind CSS v4 tokens', time: '1 phút trước' },
  ],
  [
    { id: 'f5', title: 'Phát hành /r/registry.json', time: 'Vừa xong' },
    { id: 'f6', title: 'Chuẩn hóa vùng chạm 44×44px', time: '3 phút trước' },
  ],
];

const FEED_BATCHES_EN = [
  [
    { id: 'f1', title: 'Updated @dat-ui/wallet-stack', time: 'Just now' },
    { id: 'f2', title: 'Tuned springs for iOS Safari', time: '2m ago' },
  ],
  [
    { id: 'f3', title: 'Added Amber Atelier preset', time: 'Just now' },
    { id: 'f4', title: 'Tailwind CSS v4 token support', time: '1m ago' },
  ],
  [
    { id: 'f5', title: 'Published /r/registry.json', time: 'Just now' },
    { id: 'f6', title: 'Verified 44×44px touch targets', time: '3m ago' },
  ],
];

export function PullToRefreshDemo() {
  const { springTransition } = useKinoTheme();
  const { locale } = useLocale();
  const [batchIndex, setBatchIndex] = React.useState(0);
  const [refreshing, setRefreshing] = React.useState(false);

  const batches = locale === 'en' ? FEED_BATCHES_EN : FEED_BATCHES_VI;

  const triggerRefresh = React.useCallback(() => {
    if (refreshing) return;
    setRefreshing(true);
    setTimeout(() => {
      setBatchIndex((prev) => (prev + 1) % batches.length);
      setRefreshing(false);
    }, 550);
  }, [refreshing, batches.length]);

  const items = batches[batchIndex];

  return (
    <div className="w-full max-w-[280px] overflow-hidden rounded-[var(--radius)] border border-border bg-surface">
      <div className="flex items-center justify-between border-b border-border px-3.5 py-2.5">
        <span className="text-xs font-medium text-foreground">
          {locale === 'en' ? 'Recent activity' : 'Hoạt động mới'}
        </span>
        <button
          type="button"
          onClick={triggerRefresh}
          aria-label={locale === 'en' ? 'Refresh list' : 'Làm mới danh sách'}
          className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg bg-surface-muted px-2.5 text-xs font-medium text-foreground hover:bg-border/60"
        >
          <motion.span
            animate={{ rotate: refreshing ? 360 : 0 }}
            transition={
              refreshing
                ? { repeat: Infinity, duration: 0.7, ease: 'linear' }
                : { duration: 0.2 }
            }
          >
            <RefreshCw className="h-3.5 w-3.5 text-primary" />
          </motion.span>
          {locale === 'en'
            ? refreshing
              ? 'Loading...'
              : 'Refresh'
            : refreshing
              ? 'Đang tải...'
              : 'Làm mới'}
        </button>
      </div>

      <motion.div
        drag="y"
        dragConstraints={{ top: 0, bottom: 38 }}
        dragElastic={0.45}
        onDragEnd={(_, info) => {
          if (info.offset.y > 26) triggerRefresh();
        }}
        transition={springTransition}
        className="cursor-grab divide-y divide-border p-1 active:cursor-grabbing"
      >
        {items.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...springTransition, delay: idx * 0.05 }}
            className="flex items-center justify-between gap-2 px-3 py-3"
          >
            <span className="truncate text-xs font-medium text-foreground">
              {item.title}
            </span>
            <span className="shrink-0 text-[11px] text-muted-foreground">
              {item.time}
            </span>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
