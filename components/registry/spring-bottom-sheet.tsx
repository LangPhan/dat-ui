'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Layers, SlidersHorizontal, X } from 'lucide-react';
import { useKinoTheme } from '@/components/theme-provider';

const ACTIONS = [
  { id: 'copy', label: 'Sao chép lệnh CLI', detail: 'npx shadcn add' },
  { id: 'theme', label: 'Áp dụng Preset hiện tại', detail: 'CSS Variables' },
  { id: 'mobile', label: 'Bật chế độ chạm 44px', detail: 'Mobile-first' },
];

export function SpringBottomSheetDemo() {
  const { springTransition } = useKinoTheme();
  const [open, setOpen] = React.useState(false);
  const [selectedId, setSelectedId] = React.useState('copy');

  return (
    <div className="flex w-full flex-col items-center justify-center gap-3">
      <div className="w-full max-w-[260px] rounded-[var(--radius)] border border-border bg-surface p-3.5">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>Thao tác đang chọn</span>
          <span className="font-medium text-primary">
            {ACTIONS.find((a) => a.id === selectedId)?.detail}
          </span>
        </div>
        <p className="mt-1.5 text-sm font-medium text-foreground">
          {ACTIONS.find((a) => a.id === selectedId)?.label}
        </p>
      </div>

      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex min-h-[44px] items-center gap-2 rounded-[var(--radius)] bg-primary px-4 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90 whitespace-nowrap shrink-0"
      >
        <SlidersHorizontal className="h-3.5 w-3.5" />
        Mở Bottom Sheet
      </button>

      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
            <motion.button
              type="button"
              aria-label="Đóng ngăn kéo Bottom Sheet"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Tùy chọn nhanh di động"
              initial={{ y: '100%', opacity: 0.7 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: '100%', opacity: 0 }}
              drag="y"
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0.05, bottom: 0.6 }}
              onDragEnd={(_, info) => {
                if (info.offset.y > 80 || info.velocity.y > 380) {
                  setOpen(false);
                }
              }}
              transition={springTransition}
              className="relative z-10 w-full max-w-md rounded-t-3xl border border-border bg-surface p-5 shadow-xl sm:rounded-3xl"
            >
              <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-border" />
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h3 className="text-base font-semibold text-foreground">
                    Tùy chọn nhanh di động
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Vuốt xuống hoặc chạm chọn mục bên dưới.
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="Đóng bảng tùy chọn"
                  onClick={() => setOpen(false)}
                  className="flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-surface-muted hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-2">
                {ACTIONS.map((action) => {
                  const isActive = selectedId === action.id;
                  return (
                    <button
                      key={action.id}
                      type="button"
                      onClick={() => {
                        setSelectedId(action.id);
                        setOpen(false);
                      }}
                      className="flex min-h-[52px] w-full items-center justify-between rounded-[var(--radius)] border border-border bg-background px-4 text-left transition-colors hover:bg-surface-muted"
                    >
                      <span className="flex items-center gap-3">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-soft text-accent-foreground">
                          <Layers className="h-4 w-4" />
                        </span>
                        <span>
                          <span className="block text-sm font-medium text-foreground">
                            {action.label}
                          </span>
                          <span className="block text-xs text-muted-foreground">
                            {action.detail}
                          </span>
                        </span>
                      </span>
                      {isActive && <Check className="h-4 w-4 text-primary" />}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
