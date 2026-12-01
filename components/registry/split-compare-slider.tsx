'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { Columns2 } from 'lucide-react';
import { useKinoTheme } from '@/components/theme-provider';
import { useLocale } from '@/components/locale-provider';

export function SplitCompareSliderDemo() {
  const { springTransition } = useKinoTheme();
  const { locale } = useLocale();
  const [ratio, setRatio] = React.useState(52);

  const copy =
    locale === 'en'
      ? {
          darkLabel: 'Dark Mode',
          oledTitle: 'OLED Surface',
          oledContrast: 'Contrast 14.2:1',
          lightLabel: 'Light Mode',
          paperTitle: 'Editorial Paper',
          paperContrast: 'Contrast 6.8:1',
          rangeAria: 'Drag split comparison slider',
        }
      : {
          darkLabel: 'Chế độ Tối',
          oledTitle: 'Giao diện OLED',
          oledContrast: 'Tương phản 14.2:1',
          lightLabel: 'Chế độ Sáng',
          paperTitle: 'Giao diện Giấy',
          paperContrast: 'Tương phản 6.8:1',
          rangeAria: 'Kéo thanh so sánh giao diện',
        };

  return (
    <div className="flex w-full max-w-[280px] flex-col gap-3">
      <div className="relative h-32 w-full overflow-hidden rounded-2xl border border-border bg-surface select-none">
        {/* Right / After layer */}
        <div className="absolute inset-0 flex flex-col justify-between bg-surface p-3.5">
          <div className="flex items-center justify-between text-[11px] text-muted-foreground">
            <span>{copy.darkLabel}</span>
            <span className="font-mono text-primary">Dark Token</span>
          </div>
          <div className="rounded-xl bg-foreground p-2.5 text-background">
            <p className="text-xs font-semibold">{copy.oledTitle}</p>
            <p className="font-mono text-[10px] opacity-75">{copy.oledContrast}</p>
          </div>
        </div>

        {/* Left / Before clipped layer */}
        <motion.div
          animate={{ width: `${ratio}%` }}
          transition={springTransition}
          className="absolute inset-y-0 left-0 overflow-hidden border-r-2 border-primary bg-accent-soft"
        >
          <div className="flex h-full w-[278px] flex-col justify-between p-3.5">
            <div className="flex items-center justify-between text-[11px] text-accent-foreground">
              <span>{copy.lightLabel}</span>
              <span className="font-mono">Light Token</span>
            </div>
            <div className="rounded-xl border border-border bg-surface p-2.5 text-foreground shadow-2xs">
              <p className="text-xs font-semibold">{copy.paperTitle}</p>
              <p className="font-mono text-[10px] text-muted-foreground">{copy.paperContrast}</p>
            </div>
          </div>
        </motion.div>

        {/* Handle badge */}
        <motion.div
          animate={{ left: `${ratio}%` }}
          transition={springTransition}
          className="pointer-events-none absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary p-1.5 text-primary-foreground shadow-sm"
        >
          <Columns2 className="h-3.5 w-3.5" />
        </motion.div>
      </div>

      <div className="flex items-center gap-2">
        <input
          type="range"
          min={15}
          max={85}
          value={ratio}
          aria-label={copy.rangeAria}
          onChange={(e) => setRatio(Number(e.target.value))}
          className="h-2 flex-1 cursor-pointer accent-[var(--primary)]"
        />
        <span className="w-10 text-right font-mono text-xs tabular-nums text-muted-foreground">
          {ratio}%
        </span>
      </div>
    </div>
  );
}
