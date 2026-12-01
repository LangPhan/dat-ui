'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Minus, Plus } from 'lucide-react';
import { useKinoTheme } from '@/components/theme-provider';
import { useLocale } from '@/components/locale-provider';

export function CountdownFlipClockDemo() {
  const { springTransition } = useKinoTheme();
  const { locale } = useLocale();
  const [seconds, setSeconds] = React.useState(45);
  const [direction, setDirection] = React.useState(1);

  const adjust = (delta: number) => {
    setDirection(delta > 0 ? 1 : -1);
    setSeconds((prev) => Math.max(0, Math.min(99, prev + delta)));
  };

  const formatted = String(seconds).padStart(2, '0');

  return (
    <div className="flex w-full max-w-[270px] flex-col items-center gap-3">
      <div className="flex items-center gap-2">
        <div className="flex h-16 w-16 flex-col items-center justify-center rounded-2xl border border-border bg-surface shadow-xs">
          <span className="font-mono text-2xl font-bold tabular-nums text-foreground">
            04
          </span>
          <span className="text-[10px] text-muted-foreground">
            {locale === 'en' ? 'Min' : 'Phút'}
          </span>
        </div>
        <span className="font-mono text-xl font-bold text-primary">:</span>
        <div className="relative flex h-16 w-16 flex-col items-center justify-center overflow-hidden rounded-2xl border border-primary/40 bg-accent-soft shadow-xs">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={formatted}
              initial={{ opacity: 0, y: direction * 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: direction * -18 }}
              transition={springTransition}
              className="font-mono text-2xl font-bold tabular-nums text-accent-foreground"
            >
              {formatted}
            </motion.span>
          </AnimatePresence>
          <span className="text-[10px] text-accent-foreground/80">
            {locale === 'en' ? 'Sec' : 'Giây'}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => adjust(-5)}
          className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-border bg-surface px-3 text-xs font-medium text-foreground hover:bg-surface-muted"
        >
          <Minus className="h-3.5 w-3.5" /> 5s
        </button>
        <button
          type="button"
          onClick={() => adjust(15)}
          className="inline-flex min-h-[34px] items-center gap-1 rounded-lg bg-primary px-3 text-xs font-medium text-primary-foreground"
        >
          <Plus className="h-3.5 w-3.5" /> 15s
        </button>
      </div>
    </div>
  );
}
