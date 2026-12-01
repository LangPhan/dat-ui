'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { Columns2 } from 'lucide-react';
import { useKinoTheme } from '@/components/theme-provider';

export function SplitCompareSliderDemo() {
  const { springTransition } = useKinoTheme();
  const [ratio, setRatio] = React.useState(52);

  return (
    <div className="flex w-full max-w-[280px] flex-col gap-3">
      <div className="relative h-32 w-full overflow-hidden rounded-2xl border border-border bg-surface select-none">
        {/* Right / After layer */}
        <div className="absolute inset-0 flex flex-col justify-between bg-surface p-3.5">
          <div className="flex items-center justify-between text-[11px] text-muted-foreground">
            <span>Chế độ Tối</span>
            <span className="font-mono text-primary">Dark Token</span>
          </div>
          <div className="rounded-xl bg-foreground p-2.5 text-background">
            <p className="text-xs font-semibold">Giao diện OLED</p>
            <p className="font-mono text-[10px] opacity-75">Tương phản 14.2:1</p>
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
              <span>Chế độ Sáng</span>
              <span className="font-mono">Light Token</span>
            </div>
            <div className="rounded-xl border border-border bg-surface p-2.5 text-foreground shadow-2xs">
              <p className="text-xs font-semibold">Giao diện Giấy</p>
              <p className="font-mono text-[10px] text-muted-foreground">Tương phản 6.8:1</p>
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
          aria-label="Kéo thanh so sánh giao diện"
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
