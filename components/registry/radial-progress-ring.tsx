'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { useKinoTheme } from '@/components/theme-provider';
import { useLocale } from '@/components/locale-provider';

const MILESTONES = [25, 68, 92, 100];

export function RadialProgressRingDemo() {
  const { springTransition } = useKinoTheme();
  const { locale } = useLocale();
  const [percent, setPercent] = React.useState(68);

  return (
    <div className="flex w-full max-w-[270px] flex-col items-center gap-3.5">
      <div className="relative flex h-32 w-32 items-center justify-center">
        <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" aria-hidden="true">
          <circle
            cx="60"
            cy="60"
            r="48"
            fill="none"
            stroke="var(--surface-muted)"
            strokeWidth="10"
          />
          <motion.circle
            cx="60"
            cy="60"
            r="48"
            fill="none"
            stroke="var(--primary)"
            strokeWidth="10"
            strokeLinecap="round"
            initial={false}
            animate={{ pathLength: percent / 100 }}
            transition={springTransition}
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="font-mono text-2xl font-semibold tabular-nums text-foreground">
            {percent}%
          </span>
          <span className="text-[11px] text-muted-foreground">
            {locale === 'en' ? 'Complete' : 'Hoàn thành'}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-1.5">
        {MILESTONES.map((value) => {
          const active = percent === value;
          return (
            <button
              key={value}
              type="button"
              aria-pressed={active}
              onClick={() => setPercent(value)}
              className={
                active
                  ? 'min-h-[34px] rounded-[var(--radius)] bg-primary px-2.5 font-mono text-xs font-medium tabular-nums text-primary-foreground'
                  : 'min-h-[34px] rounded-[var(--radius)] border border-border bg-surface px-2.5 font-mono text-xs font-medium tabular-nums text-muted-foreground hover:text-foreground'
              }
            >
              {value}%
            </button>
          );
        })}
      </div>
    </div>
  );
}
