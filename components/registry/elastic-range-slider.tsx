'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { Volume2 } from 'lucide-react';
import { useKinoTheme } from '@/components/theme-provider';
import { useLocale } from '@/components/locale-provider';

const STOPS = [0, 25, 50, 75, 100];

export function ElasticRangeSliderDemo() {
  const { springTransition } = useKinoTheme();
  const { locale } = useLocale();
  const [val, setVal] = React.useState(75);
  const [active, setActive] = React.useState(false);

  return (
    <div className="flex w-full max-w-[280px] flex-col gap-3 rounded-[var(--radius)] border border-border bg-surface p-4">
      <div className="flex items-center justify-between text-xs">
        <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
          <Volume2 className="h-4 w-4 text-primary" />
          {locale === 'en' ? 'Haptic intensity' : 'Độ nảy phản hồi'}
        </span>
        <motion.span
          animate={{ scale: active ? 1.14 : 1 }}
          transition={springTransition}
          className="rounded-md bg-accent-soft px-2 py-0.5 font-mono text-xs font-semibold tabular-nums text-accent-foreground"
        >
          {val}%
        </motion.span>
      </div>

      <div className="relative flex h-8 items-center">
        <div className="h-2 w-full overflow-hidden rounded-full bg-surface-muted">
          <motion.div
            animate={{ width: `${val}%` }}
            transition={springTransition}
            className="h-full rounded-full bg-primary"
          />
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={val}
          aria-label={
            locale === 'en' ? 'Adjust haptic intensity' : 'Điều chỉnh độ nảy phản hồi'
          }
          onPointerDown={() => setActive(true)}
          onPointerUp={() => setActive(false)}
          onChange={(e) => setVal(Number(e.target.value))}
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
        />
      </div>

      <div className="flex items-center justify-between gap-1">
        {STOPS.map((stop) => (
          <button
            key={stop}
            type="button"
            onClick={() => setVal(stop)}
            className={`min-h-[30px] flex-1 rounded-md font-mono text-[11px] tabular-nums transition-colors ${
              val === stop
                ? 'bg-primary text-primary-foreground'
                : 'bg-surface-muted text-muted-foreground hover:text-foreground'
            }`}
          >
            {stop}
          </button>
        ))}
      </div>
    </div>
  );
}
