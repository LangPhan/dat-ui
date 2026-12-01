'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Disc3, PackageCheck, PhoneCall } from 'lucide-react';
import { useKinoTheme } from '@/components/theme-provider';
import { useLocale } from '@/components/locale-provider';

type IslandMode = 'idle' | 'music' | 'delivery' | 'call';

const MODE_LABELS_VI: { id: IslandMode; label: string }[] = [
  { id: 'idle', label: 'Thu gọn' },
  { id: 'music', label: 'Nhạc' },
  { id: 'delivery', label: 'Đơn hàng' },
  { id: 'call', label: 'Cuộc gọi' },
];

const MODE_LABELS_EN: { id: IslandMode; label: string }[] = [
  { id: 'idle', label: 'Compact' },
  { id: 'music', label: 'Music' },
  { id: 'delivery', label: 'Order' },
  { id: 'call', label: 'Call' },
];

export function DynamicIslandDemo() {
  const { springTransition } = useKinoTheme();
  const { locale } = useLocale();
  const [mode, setMode] = React.useState<IslandMode>('music');

  const modeLabels = locale === 'en' ? MODE_LABELS_EN : MODE_LABELS_VI;
  const copy =
    locale === 'en'
      ? {
          idleTitle: 'DAT Live',
          nowPlaying: 'Now playing · 02:14',
          deliveryTitle: 'On the way',
          deliveryEta: 'Arriving in ~6 min',
          callTitle: 'Design Team',
        }
      : {
          idleTitle: 'DAT Live',
          nowPlaying: 'Đang phát · 02:14',
          deliveryTitle: 'Đang giao tới bạn',
          deliveryEta: 'Còn khoảng 6 phút',
          callTitle: 'Nhóm Thiết kế',
        };

  return (
    <div className="flex w-full max-w-[290px] flex-col items-center gap-4">
      <div className="flex min-h-[82px] w-full items-center justify-center">
        <motion.div
          layout
          transition={springTransition}
          className="overflow-hidden rounded-[24px] bg-foreground px-4 py-2.5 text-background shadow-md"
        >
          <AnimatePresence mode="wait" initial={false}>
            {mode === 'idle' && (
              <motion.div
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2 px-2 py-0.5 text-xs font-medium"
              >
                <span className="h-2 w-2 rounded-full bg-primary" />
                <span>{copy.idleTitle}</span>
              </motion.div>
            )}

            {mode === 'music' && (
              <motion.div
                key="music"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="flex w-[228px] items-center justify-between gap-3 py-1"
              >
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                    <Disc3 className="h-4 w-4 animate-spin" />
                  </div>
                  <div className="text-left">
                    <p className="text-xs font-semibold">Lo-fi Studio</p>
                    <p className="text-[11px] opacity-75">{copy.nowPlaying}</p>
                  </div>
                </div>
                <div className="flex items-end gap-0.5">
                  <span className="h-3 w-1 rounded-full bg-primary" />
                  <span className="h-5 w-1 rounded-full bg-primary" />
                  <span className="h-2.5 w-1 rounded-full bg-primary" />
                </div>
              </motion.div>
            )}

            {mode === 'delivery' && (
              <motion.div
                key="delivery"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="flex w-[238px] items-center justify-between gap-3 py-1"
              >
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                    <PackageCheck className="h-4 w-4" />
                  </div>
                  <div className="text-left">
                    <p className="text-xs font-semibold">{copy.deliveryTitle}</p>
                    <p className="text-[11px] opacity-75">{copy.deliveryEta}</p>
                  </div>
                </div>
                <span className="font-mono text-xs font-semibold text-primary">82%</span>
              </motion.div>
            )}

            {mode === 'call' && (
              <motion.div
                key="call"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="flex w-[224px] items-center justify-between gap-3 py-1"
              >
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <PhoneCall className="h-4 w-4" />
                  </div>
                  <div className="text-left">
                    <p className="text-xs font-semibold">{copy.callTitle}</p>
                    <p className="font-mono text-[11px] tabular-nums opacity-75">04:38</p>
                  </div>
                </div>
                <span className="h-2.5 w-2.5 rounded-full bg-primary" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {modeLabels.map((item) => {
          const active = mode === item.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={active}
              onClick={() => setMode(item.id)}
              className={
                active
                  ? 'min-h-[34px] rounded-full bg-primary px-3 text-xs font-medium text-primary-foreground'
                  : 'min-h-[34px] rounded-full border border-border bg-surface px-3 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground'
              }
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
