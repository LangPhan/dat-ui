'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, RefreshCw, TrendingUp } from 'lucide-react';
import { useKinoTheme } from '@/components/theme-provider';
import { useLocale } from '@/components/locale-provider';

export function FlipMetricCardDemo() {
  const { springTransition } = useKinoTheme();
  const { locale } = useLocale();
  const [flipped, setFlipped] = React.useState(false);

  const copy =
    locale === 'en'
      ? {
          frameRate: 'Frame rate',
          delta: '+18% smoother than CSS',
          breakdown: 'Detailed breakdown',
          touchLatency: 'Tap latency',
          toFront: 'Show summary view',
          toBack: 'Flip for 3D details',
        }
      : {
          frameRate: 'Tốc độ khung hình',
          delta: '+18% mượt hơn CSS thuần',
          breakdown: 'Phân tích chi tiết',
          touchLatency: 'Độ trễ chạm',
          toFront: 'Xem mặt tổng quan',
          toBack: 'Lật xem chi tiết 3D',
        };

  return (
    <div className="flex w-full max-w-[270px] flex-col items-center gap-3 [perspective:900px]">
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={springTransition}
        className="relative h-36 w-full [transform-style:preserve-3d]"
      >
        {/* Front Face */}
        <div className="absolute inset-0 flex flex-col justify-between rounded-2xl border border-border bg-surface p-4 shadow-xs [backface-visibility:hidden]">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>{copy.frameRate}</span>
            <TrendingUp className="h-4 w-4 text-primary" />
          </div>
          <div>
            <p className="font-mono text-3xl font-semibold tabular-nums text-foreground">
              60 FPS
            </p>
            <p className="mt-0.5 text-[11px] text-primary">
              {copy.delta}
            </p>
          </div>
        </div>

        {/* Back Face */}
        <div className="absolute inset-0 flex flex-col justify-between rounded-2xl border border-primary/30 bg-primary p-4 text-primary-foreground shadow-xs [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <div className="flex items-center justify-between text-xs opacity-85">
            <span>{copy.breakdown}</span>
            <ArrowUpRight className="h-4 w-4" />
          </div>
          <div className="space-y-1.5 text-xs">
            <div className="flex items-center justify-between">
              <span className="opacity-85">GPU Composite</span>
              <span className="font-mono font-semibold tabular-nums">100%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="opacity-85">{copy.touchLatency}</span>
              <span className="font-mono font-semibold tabular-nums">11 ms</span>
            </div>
          </div>
        </div>
      </motion.div>

      <button
        type="button"
        onClick={() => setFlipped((v) => !v)}
        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[var(--radius)] border border-border bg-surface px-3.5 text-xs font-medium text-foreground transition-colors hover:bg-surface-muted"
      >
        <RefreshCw className="h-3.5 w-3.5 text-primary" />
        {flipped ? copy.toFront : copy.toBack}
      </button>
    </div>
  );
}
