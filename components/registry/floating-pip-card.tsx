'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { Maximize2, Minimize2, Sparkles } from 'lucide-react';
import { useKinoTheme } from '@/components/theme-provider';
import { useLocale } from '@/components/locale-provider';

export function FloatingPipCardDemo() {
  const { springTransition } = useKinoTheme();
  const { locale } = useLocale();
  const [corner, setCorner] = React.useState<'tl' | 'tr' | 'bl' | 'br'>('br');
  const [expanded, setExpanded] = React.useState(false);

  const positions: Record<typeof corner, string> = {
    tl: 'top-2.5 left-2.5',
    tr: 'top-2.5 right-2.5',
    bl: 'bottom-2.5 left-2.5',
    br: 'bottom-2.5 right-2.5',
  };

  return (
    <div className="flex w-full max-w-[280px] flex-col gap-2.5">
      <div className="relative h-36 w-full overflow-hidden rounded-2xl border border-border bg-surface-muted/70 p-2.5">
        <div className="flex flex-wrap gap-1.5">
          {(['tl', 'tr', 'bl', 'br'] as const).map((pos) => (
            <button
              key={pos}
              type="button"
              onClick={() => setCorner(pos)}
              className={`rounded-md px-2 py-1 font-mono text-[10px] font-medium ${
                corner === pos
                  ? 'bg-primary text-primary-foreground'
                  : 'border border-border bg-surface text-muted-foreground'
              }`}
            >
              {locale === 'en' ? `Corner ${pos.toUpperCase()}` : `Góc ${pos.toUpperCase()}`}
            </button>
          ))}
        </div>

        <motion.div
          layout
          transition={springTransition}
          className={`absolute ${positions[corner]} flex items-center justify-between gap-2.5 rounded-xl border border-border bg-surface p-2.5 shadow-md ${
            expanded ? 'w-48' : 'w-36'
          }`}
        >
          <div className="flex min-w-0 items-center gap-2">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Sparkles className="h-3.5 w-3.5" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-[11px] font-semibold text-foreground">
                DAT PiP
              </p>
              <p className="font-mono text-[10px] text-primary">60 FPS</p>
            </div>
          </div>
          <button
            type="button"
            aria-label={
              locale === 'en'
                ? expanded
                  ? 'Collapse PiP card'
                  : 'Expand PiP card'
                : expanded
                  ? 'Thu nhỏ thẻ PiP'
                  : 'Phóng to thẻ PiP'
            }
            onClick={() => setExpanded((v) => !v)}
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-surface-muted hover:text-foreground"
          >
            {expanded ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
          </button>
        </motion.div>
      </div>
    </div>
  );
}
