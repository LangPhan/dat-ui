'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { BarChart3 } from 'lucide-react';
import { useKinoTheme } from '@/components/theme-provider';
import { useLocale } from '@/components/locale-provider';

const PERIODS_VI = {
  week: { label: '7 ngày', values: [42, 64, 58, 86, 72, 95, 88], peak: '+24%' },
  month: { label: '30 ngày', values: [55, 48, 76, 62, 90, 84, 100], peak: '+38%' },
};

const PERIODS_EN = {
  week: { label: '7 days', values: [42, 64, 58, 86, 72, 95, 88], peak: '+24%' },
  month: { label: '30 days', values: [55, 48, 76, 62, 90, 84, 100], peak: '+38%' },
};

export function SpringBarSparklineDemo() {
  const { springTransition } = useKinoTheme();
  const { locale } = useLocale();
  const [period, setPeriod] = React.useState<'week' | 'month'>('week');

  const periods = locale === 'en' ? PERIODS_EN : PERIODS_VI;
  const current = periods[period];

  return (
    <div className="flex w-full max-w-[280px] flex-col gap-3 rounded-2xl border border-border bg-surface p-4 shadow-xs">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
          <BarChart3 className="h-4 w-4 text-primary" />
          <span>{locale === 'en' ? 'CLI install velocity' : 'Hiệu suất tải CLI'}</span>
        </div>
        <span className="rounded-md bg-accent-soft px-2 py-0.5 font-mono text-[11px] font-semibold text-accent-foreground">
          {current.peak}
        </span>
      </div>

      <div className="flex h-20 items-end justify-between gap-2 pt-2">
        {current.values.map((v, idx) => (
          <div
            key={idx}
            className="flex h-full flex-1 items-end rounded-md bg-surface-muted p-0.5"
          >
            <motion.div
              animate={{ height: `${v}%` }}
              transition={springTransition}
              className="w-full rounded-sm bg-primary"
            />
          </div>
        ))}
      </div>

      <div className="flex items-center justify-end gap-1.5">
        {(['week', 'month'] as const).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setPeriod(key)}
            className={`min-h-[30px] rounded-lg px-2.5 text-xs font-medium transition-colors ${
              period === key
                ? 'bg-primary text-primary-foreground'
                : 'border border-border bg-background text-muted-foreground hover:text-foreground'
            }`}
          >
            {periods[key].label}
          </button>
        ))}
      </div>
    </div>
  );
}
