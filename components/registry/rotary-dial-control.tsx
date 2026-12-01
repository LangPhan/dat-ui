'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { Minus, Plus, Sliders } from 'lucide-react';
import { useKinoTheme } from '@/components/theme-provider';

const DIAL_MODES = [
  { angle: -60, label: 'Êm ái', hz: '45 Hz' },
  { angle: 0, label: 'Cân bằng', hz: '60 Hz' },
  { angle: 60, label: 'Tức thì', hz: '120 Hz' },
];

export function RotaryDialControlDemo() {
  const { springTransition } = useKinoTheme();
  const [idx, setIdx] = React.useState(1);
  const current = DIAL_MODES[idx];

  return (
    <div className="flex w-full max-w-[270px] flex-col items-center gap-3">
      <div className="relative flex h-28 w-28 items-center justify-center rounded-full border-2 border-border bg-surface shadow-inner">
        <motion.div
          animate={{ rotate: current.angle }}
          transition={springTransition}
          className="relative flex h-20 w-20 items-center justify-center rounded-full border border-border bg-surface-muted shadow-xs"
        >
          <span className="absolute top-2 h-2.5 w-1.5 rounded-full bg-primary" />
          <Sliders className="h-4 w-4 text-muted-foreground" />
        </motion.div>
      </div>

      <div className="flex w-full items-center justify-between gap-2 rounded-[var(--radius)] border border-border bg-surface px-3 py-2">
        <button
          type="button"
          aria-label="Giảm nấc núm xoay"
          disabled={idx === 0}
          onClick={() => setIdx((i) => Math.max(0, i - 1))}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-background text-foreground disabled:opacity-40"
        >
          <Minus className="h-3.5 w-3.5" />
        </button>

        <div className="text-center">
          <p className="text-xs font-semibold text-foreground">{current.label}</p>
          <p className="font-mono text-[10px] text-primary">{current.hz}</p>
        </div>

        <button
          type="button"
          aria-label="Tăng nấc núm xoay"
          disabled={idx === DIAL_MODES.length - 1}
          onClick={() => setIdx((i) => Math.min(DIAL_MODES.length - 1, i + 1))}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-background text-foreground disabled:opacity-40"
        >
          <Plus className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
