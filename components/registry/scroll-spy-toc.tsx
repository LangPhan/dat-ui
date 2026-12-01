'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { useKinoTheme } from '@/components/theme-provider';
import { useLocale } from '@/components/locale-provider';

const SECTIONS_VI = [
  { id: 's1', title: '01. Khởi tạo', note: 'Cấu hình components.json trong 10 giây' },
  { id: 's2', title: '02. Preset màu', note: 'Đồng bộ 6 bảng màu Sáng & Tối WCAG AA' },
  { id: 's3', title: '03. Motion Spring', note: 'Tùy chỉnh độ cứng và giảm chấn mượt mà' },
  { id: 's4', title: '04. Xuất bản', note: 'Tải mã nguồn TypeScript sạch vào dự án' },
];

const SECTIONS_EN = [
  { id: 's1', title: '01. Setup', note: 'Configure components.json in 10 seconds' },
  { id: 's2', title: '02. Presets', note: 'Sync 6 WCAG AA Light & Dark palettes' },
  { id: 's3', title: '03. Motion Spring', note: 'Customize stiffness and damping physics' },
  { id: 's4', title: '04. Ship', note: 'Copy clean TypeScript source to your app' },
];

export function ScrollSpyTocDemo({ instanceId = 'toc' }: { instanceId?: string }) {
  const { springTransition } = useKinoTheme();
  const { locale } = useLocale();
  const [activeId, setActiveId] = React.useState('s2');

  const sections = locale === 'en' ? SECTIONS_EN : SECTIONS_VI;
  const current = sections.find((s) => s.id === activeId) ?? sections[0];

  return (
    <div className="flex w-full max-w-[290px] flex-col gap-3 rounded-[var(--radius)] border border-border bg-surface p-3.5">
      <div className="relative flex flex-col border-l border-border pl-3">
        {sections.map((sec) => {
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
