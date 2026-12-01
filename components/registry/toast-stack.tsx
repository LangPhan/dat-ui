'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BellPlus, CheckCircle2, X } from 'lucide-react';
import { useKinoTheme } from '@/components/theme-provider';

interface ToastItem {
  id: number;
  title: string;
  detail: string;
}

const MESSAGES = [
  { title: 'Đã cài đặt Swipe Card Stack', detail: 'components/dat/swipe-card-stack.tsx' },
  { title: 'Đã áp dụng Preset màu mới', detail: 'Cập nhật biến CSS Tailwind v4' },
  { title: 'Registry JSON sẵn sàng', detail: 'Tương thích shadcn CLI & MCP' },
];

export function ToastStackDemo() {
  const { springTransition } = useKinoTheme();
  const [toasts, setToasts] = React.useState<ToastItem[]>([
    { id: 1, ...MESSAGES[0] },
  ]);
  const counterRef = React.useRef(2);

  const pushToast = () => {
    const template = MESSAGES[counterRef.current % MESSAGES.length];
    const nextId = counterRef.current++;
    setToasts((prev) => [{ id: nextId, ...template }, ...prev].slice(0, 3));
  };

  const dismissToast = (id: number) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="flex w-full max-w-[290px] flex-col items-center gap-3">
      <button
        type="button"
        onClick={pushToast}
        className="inline-flex min-h-[42px] items-center gap-1.5 rounded-[var(--radius)] bg-primary px-4 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90 whitespace-nowrap"
      >
        <BellPlus className="h-3.5 w-3.5" />
        Gửi thông báo mới
      </button>

      <div className="flex min-h-[120px] w-full flex-col gap-2">
        <AnimatePresence initial={false} mode="popLayout">
          {toasts.length === 0 ? (
            <motion.p
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-6 text-center text-xs text-muted-foreground"
            >
              Chưa có thông báo nào. Bấm nút trên để thử.
            </motion.p>
          ) : (
            toasts.map((toast) => (
              <motion.div
                key={toast.id}
                layout
                initial={{ opacity: 0, y: -12, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, x: 60, scale: 0.94 }}
                transition={springTransition}
                className="flex items-start justify-between gap-2.5 rounded-[var(--radius)] border border-border bg-surface p-3 shadow-xs"
              >
                <div className="flex items-start gap-2.5 min-w-0">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-foreground">
                      {toast.title}
                    </p>
                    <p className="truncate text-[11px] text-muted-foreground">
                      {toast.detail}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  aria-label={`Đóng thông báo ${toast.title}`}
                  onClick={() => dismissToast(toast.id)}
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-surface-muted hover:text-foreground"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
