'use client';

import * as React from 'react';
import { Reorder } from 'motion/react';
import { ArrowDown, ArrowUp, GripVertical } from 'lucide-react';
import { useKinoTheme } from '@/components/theme-provider';
import { useLocale } from '@/components/locale-provider';

interface ReorderTask {
  id: string;
  label: string;
  tag: string;
}

const TASKS_VI: Record<string, ReorderTask> = {
  t1: { id: 't1', label: 'Thiết kế hệ thống màu', tag: 'Ưu tiên 1' },
  t2: { id: 't2', label: 'Tinh chỉnh lò xo Motion', tag: 'Ưu tiên 2' },
  t3: { id: 't3', label: 'Kiểm thử chạm 390px', tag: 'Ưu tiên 3' },
};

const TASKS_EN: Record<string, ReorderTask> = {
  t1: { id: 't1', label: 'Design color token system', tag: 'Priority 1' },
  t2: { id: 't2', label: 'Tune Motion spring curves', tag: 'Priority 2' },
  t3: { id: 't3', label: 'Verify 390px mobile taps', tag: 'Priority 3' },
};

export function DraggableReorderListDemo() {
  const { springTransition } = useKinoTheme();
  const { locale } = useLocale();
  const [order, setOrder] = React.useState<string[]>(['t1', 't2', 't3']);

  const taskMap = locale === 'en' ? TASKS_EN : TASKS_VI;

  const moveItem = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= order.length) return;
    setOrder((prev) => {
      const next = [...prev];
      const [picked] = next.splice(index, 1);
      next.splice(target, 0, picked);
      return next;
    });
  };

  return (
    <div className="w-full max-w-[290px]">
      <Reorder.Group
        axis="y"
        values={order}
        onReorder={setOrder}
        className="flex flex-col gap-2"
      >
        {order.map((id, idx) => {
          const item = taskMap[id];
          return (
            <Reorder.Item
              key={id}
              value={id}
              transition={springTransition}
              whileDrag={{ scale: 1.03, boxShadow: '0 8px 24px rgba(0,0,0,0.08)' }}
              className="flex items-center justify-between gap-2 rounded-[var(--radius)] border border-border bg-surface px-3 py-2.5 shadow-2xs select-none cursor-grab active:cursor-grabbing"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <GripVertical className="h-4 w-4 shrink-0 text-muted-foreground" />
                <div className="min-w-0">
                  <p className="truncate text-xs font-medium text-foreground">
                    {item.label}
                  </p>
                  <span className="font-mono text-[10px] text-primary">
                    #{idx + 1} · {item.tag}
                  </span>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  aria-label={
                    locale === 'en'
                      ? `Move "${item.label}" up`
                      : `Đưa "${item.label}" lên`
                  }
                  disabled={idx === 0}
                  onClick={() => moveItem(idx, -1)}
                  className="flex h-7 w-7 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-colors hover:text-foreground disabled:opacity-35"
                >
                  <ArrowUp className="h-3 w-3" />
                </button>
                <button
                  type="button"
                  aria-label={
                    locale === 'en'
                      ? `Move "${item.label}" down`
                      : `Đưa "${item.label}" xuống`
                  }
                  disabled={idx === order.length - 1}
                  onClick={() => moveItem(idx, 1)}
                  className="flex h-7 w-7 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-colors hover:text-foreground disabled:opacity-35"
                >
                  <ArrowDown className="h-3 w-3" />
                </button>
              </div>
            </Reorder.Item>
          );
        })}
      </Reorder.Group>
    </div>
  );
}
