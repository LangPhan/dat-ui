'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bell, Bookmark, Plus, Share2 } from 'lucide-react';
import { useKinoTheme } from '@/components/theme-provider';
import { useLocale } from '@/components/locale-provider';

const MENU_ACTIONS_VI = [
  { id: 'share', label: 'Chia sẻ liên kết', icon: Share2 },
  { id: 'save', label: 'Lưu vào bộ sưu tập', icon: Bookmark },
  { id: 'alert', label: 'Nhận thông báo cập nhật', icon: Bell },
];

const MENU_ACTIONS_EN = [
  { id: 'share', label: 'Share link', icon: Share2 },
  { id: 'save', label: 'Save to collection', icon: Bookmark },
  { id: 'alert', label: 'Enable release alerts', icon: Bell },
];

export function FloatingActionMenuDemo() {
  const { springTransition } = useKinoTheme();
  const { locale } = useLocale();
  const [open, setOpen] = React.useState(false);
  const [lastActionId, setLastActionId] = React.useState<string | null>(null);

  const actions = locale === 'en' ? MENU_ACTIONS_EN : MENU_ACTIONS_VI;
  const selectedAction = actions.find((a) => a.id === lastActionId);
  const statusText = selectedAction
    ? locale === 'en'
      ? `Selected: ${selectedAction.label}`
      : `Đã chọn: ${selectedAction.label}`
    : locale === 'en'
      ? 'Tap the + button to open quick actions'
      : 'Chạm nút + để mở nhanh';

  return (
    <div className="flex w-full max-w-[270px] flex-col items-center justify-between gap-3">
      <div className="w-full rounded-[var(--radius)] border border-border bg-surface px-3.5 py-2.5 text-center text-xs text-muted-foreground">
        {statusText}
      </div>

      <div className="relative flex min-h-[138px] w-full flex-col items-end justify-end">
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mb-2.5 flex flex-col items-end gap-2"
            >
              {actions.map((action, idx) => {
                const Icon = action.icon;
                return (
                  <motion.button
                    key={action.id}
                    type="button"
                    initial={{ opacity: 0, y: 12, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.9 }}
                    transition={{
                      ...springTransition,
                      delay: (actions.length - 1 - idx) * 0.04,
                    }}
                    onClick={() => {
                      setLastActionId(action.id);
                      setOpen(false);
                    }}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-border bg-surface px-3.5 text-xs font-medium text-foreground shadow-xs hover:bg-surface-muted whitespace-nowrap"
                  >
                    <span>{action.label}</span>
                    <Icon className="h-3.5 w-3.5 text-primary" />
                  </motion.button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          type="button"
          aria-label={
            locale === 'en'
              ? open
                ? 'Close floating menu'
                : 'Open floating menu'
              : open
                ? 'Đóng menu nổi'
                : 'Mở menu nổi'
          }
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          whileTap={{ scale: 0.92 }}
          transition={springTransition}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm"
        >
          <motion.span
            animate={{ rotate: open ? 45 : 0 }}
            transition={springTransition}
          >
            <Plus className="h-5 w-5" />
          </motion.span>
        </motion.button>
      </div>
    </div>
  );
}
