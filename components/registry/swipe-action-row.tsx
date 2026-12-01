'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Archive, RotateCcw, Trash2 } from 'lucide-react';
import { useKinoTheme } from '@/components/theme-provider';

interface InboxEntry {
  id: string;
  sender: string;
  subject: string;
  time: string;
}

const INITIAL_ROWS: InboxEntry[] = [
  { id: 'r1', sender: 'Minh Anh', subject: 'Gửi bản thiết kế preset mới', time: '09:42' },
  { id: 'r2', sender: 'Kino CLI', subject: 'Bản phát hành v2.4 đã sẵn sàng', time: '08:15' },
];

export function SwipeActionRowDemo() {
  const { springTransition } = useKinoTheme();
  const [rows, setRows] = React.useState<InboxEntry[]>(INITIAL_ROWS);
  const [status, setStatus] = React.useState('Kéo hàng sang trái hoặc bấm biểu tượng');

  const removeRow = (id: string, actionLabel: string) => {
    const target = rows.find((r) => r.id === id);
    setRows((prev) => prev.filter((r) => r.id !== id));
    if (target) {
      setStatus(`${actionLabel}: ${target.sender}`);
    }
  };

  return (
    <div className="flex w-full max-w-[290px] flex-col gap-2.5">
      <div className="flex items-center justify-between text-[11px] text-muted-foreground">
        <span className="truncate">{status}</span>
        {rows.length < INITIAL_ROWS.length && (
          <button
            type="button"
            onClick={() => {
              setRows(INITIAL_ROWS);
              setStatus('Đã khôi phục toàn bộ mục');
            }}
            className="inline-flex shrink-0 items-center gap-1 font-medium text-primary hover:underline"
          >
            <RotateCcw className="h-3 w-3" />
            Hoàn tác
          </button>
        )}
      </div>

      <div className="flex min-h-[124px] flex-col gap-2">
        <AnimatePresence initial={false} mode="popLayout">
          {rows.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={springTransition}
              className="flex h-[120px] flex-col items-center justify-center rounded-[var(--radius)] border border-dashed border-border bg-surface/60 p-4 text-center"
            >
              <p className="text-xs font-medium text-foreground">Hộp thư đã gọn gàng</p>
              <button
                type="button"
                onClick={() => {
                  setRows(INITIAL_ROWS);
                  setStatus('Đã khôi phục toàn bộ mục');
                }}
                className="mt-2 inline-flex min-h-[34px] items-center gap-1.5 rounded-lg bg-primary px-3 text-xs font-medium text-primary-foreground"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Khôi phục mẫu
              </button>
            </motion.div>
          ) : (
            rows.map((row) => (
              <motion.div
                key={row.id}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -120, scale: 0.94 }}
                transition={springTransition}
                className="relative overflow-hidden rounded-[var(--radius)] border border-border bg-accent-soft"
              >
                <div className="absolute inset-y-0 right-2 flex items-center gap-1 text-accent-foreground">
                  <Archive className="h-3.5 w-3.5" />
                  <span className="text-[11px] font-medium">Lưu trữ</span>
                </div>

                <motion.div
                  drag="x"
                  dragConstraints={{ left: -96, right: 0 }}
                  dragElastic={0.2}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -64) {
                      removeRow(row.id, 'Đã lưu trữ');
                    }
                  }}
                  transition={springTransition}
                  className="relative z-10 flex items-center justify-between gap-2 bg-surface px-3 py-2.5 touch-pan-y cursor-grab active:cursor-grabbing"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="truncate text-xs font-semibold text-foreground">
                        {row.sender}
                      </p>
                      <span className="font-mono text-[10px] tabular-nums text-muted-foreground">
                        {row.time}
                      </span>
                    </div>
                    <p className="truncate text-[11px] text-muted-foreground">
                      {row.subject}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      aria-label={`Lưu trữ tin từ ${row.sender}`}
                      onClick={() => removeRow(row.id, 'Đã lưu trữ')}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground transition-colors hover:text-primary"
                    >
                      <Archive className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label={`Xóa tin từ ${row.sender}`}
                      onClick={() => removeRow(row.id, 'Đã xóa')}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
