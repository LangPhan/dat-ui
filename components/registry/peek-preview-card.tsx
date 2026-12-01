'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { Bell, Calendar, CheckCircle2, Sparkles } from 'lucide-react';
import { useKinoTheme } from '@/components/theme-provider';
import { useLocale } from '@/components/locale-provider';

const PEEK_OPTIONS_VI = [
  { id: 'calendar', title: 'Lịch ra mắt v3', detail: 'Thứ Sáu · 14:00 GMT+7', icon: Calendar },
  { id: 'alert', title: 'Cảnh báo tương phản', detail: 'Tất cả preset đạt chuẩn AA', icon: Bell },
];

const PEEK_OPTIONS_EN = [
  { id: 'calendar', title: 'v3 Launch Schedule', detail: 'Friday · 14:00 UTC', icon: Calendar },
  { id: 'alert', title: 'Contrast Audit', detail: 'All presets pass WCAG AA', icon: Bell },
];

export function PeekPreviewCardDemo() {
  const { springTransition } = useKinoTheme();
  const { locale } = useLocale();
  const [peeking, setPeeking] = React.useState(false);
  const [selected, setSelected] = React.useState('calendar');

  const options = locale === 'en' ? PEEK_OPTIONS_EN : PEEK_OPTIONS_VI;

  return (
    <div className="flex w-full max-w-[280px] flex-col items-center gap-3">
      <motion.div
        layout
        transition={springTransition}
        className="w-full overflow-hidden rounded-2xl border border-border bg-surface p-3.5 shadow-xs"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-accent-soft text-accent-foreground">
              <Sparkles className="h-4 w-4 text-primary" />
            </span>
            <div>
              <p className="text-xs font-semibold text-foreground">
                {locale === 'en' ? 'Quick alert' : 'Thông báo nhanh'}
              </p>
              <p className="text-[11px] text-muted-foreground">
                {locale === 'en' ? 'Tap to preview actions' : 'Chạm để mở xem trước'}
              </p>
            </div>
          </div>

          <button
            type="button"
            aria-expanded={peeking}
            onClick={() => setPeeking((v) => !v)}
            className="min-h-[34px] rounded-lg bg-primary px-3 text-xs font-medium text-primary-foreground"
          >
            {locale === 'en'
              ? peeking
                ? 'Collapse'
                : 'Quick peek'
              : peeking
                ? 'Thu gọn'
                : 'Xem nhanh'}
          </button>
        </div>

        {peeking && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={springTransition}
            className="mt-3 space-y-1.5 border-t border-border pt-2.5"
          >
            {options.map((item) => {
              const Icon = item.icon;
              const isCurrent = selected === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelected(item.id)}
                  className={`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs transition-colors ${
                    isCurrent ? 'bg-accent-soft text-accent-foreground' : 'hover:bg-surface-muted'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Icon className="h-3.5 w-3.5 text-primary" />
                    <span>
                      <strong className="block font-medium text-foreground">{item.title}</strong>
                      <span className="text-[11px] text-muted-foreground">{item.detail}</span>
                    </span>
                  </span>
                  {isCurrent && <CheckCircle2 className="h-4 w-4 text-primary" />}
                </button>
              );
            })}
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
