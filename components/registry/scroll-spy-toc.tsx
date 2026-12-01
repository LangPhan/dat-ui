'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { useKinoTheme } from '@/components/theme-provider';

const SECTIONS = [
  { id: 's1', title: '01. Khởi tạo', note: 'Cấu hình components.json trong 10 giây' },
  { id: 's2', title: '02. Preset màu', note: 'Đồng bộ 6 bảng màu Sáng & Tối WCAG AA' },
  { id: 's3', title: '03. Motion Spring', note: 'Tùy chỉnh độ cứng và giảm chấn mượt mà' },
  { id: 's4', title: '04. Xuất bản', note: 'Tải mã nguồn TypeScript sạch vào dự án' },
];

export function ScrollSpyTocDemo({ instanceId = 'toc' }: { instanceId?: string }) {
  const { springTransition } = useKinoTheme();
  const [activeId, setActiveId] = React.useState('s2');
  const current = SECTIONS.find((s) => s.id === activeId) ?? SECTIONS[0];

  return (
    <div className="flex w-full max-w-[290px] flex-col gap-3 rounded-[var(--radius)] border border-border bg-surface p-3.5">
      <div className="relative flex flex-col border-l border-border pl-3">
        {SECTIONS.map((sec) => {
          const active = sec.id === activeId;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => setActiveId(sec.id)}
              className="relative flex min-h-[32px] items-center text-left text-xs"
            >
              {active && (
                <motion.span
                  layoutId={`toc-bar-${instanceId}`}
                  transition={springTransition}
                  className="absolute -left-[13px] h-5 w-1 rounded-full bg-primary"
                />
              )}
              <span
                className={
                  active
                    ? 'font-semibold text-primary'
                    : 'text-muted-foreground hover:text-foreground'
                }
              >
                {sec.title}
              </span>
            </button>
          );
        })}
      </div>

      <p className="rounded-lg bg-surface-muted px-3 py-2 text-[11px] text-muted-foreground">
        {current.note}
      </p>
    </div>
  );
}
