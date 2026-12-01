'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { Mic, Square } from 'lucide-react';
import { useKinoTheme } from '@/components/theme-provider';
import { useLocale } from '@/components/locale-provider';

const ACTIVE_BARS = [35, 78, 52, 95, 64, 88, 42, 74, 58, 30];
const IDLE_BARS = [18, 22, 18, 24, 18, 22, 18, 24, 18, 20];

export function AudioWaveformPillDemo() {
  const { springTransition } = useKinoTheme();
  const { locale } = useLocale();
  const [recording, setRecording] = React.useState(true);
  const bars = recording ? ACTIVE_BARS : IDLE_BARS;

  return (
    <div className="flex w-full max-w-[280px] flex-col items-center gap-3">
      <div className="flex w-full items-center justify-between gap-3 rounded-full border border-border bg-surface px-3.5 py-2.5 shadow-xs">
        <button
          type="button"
          aria-label={
            locale === 'en'
              ? recording
                ? 'Stop recording'
                : 'Start recording'
              : recording
                ? 'Dừng thu âm'
                : 'Bắt đầu thu âm'
          }
          onClick={() => setRecording((v) => !v)}
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors ${
            recording
              ? 'bg-primary text-primary-foreground'
              : 'bg-surface-muted text-foreground'
          }`}
        >
          {recording ? <Square className="h-3.5 w-3.5" /> : <Mic className="h-4 w-4" />}
        </button>

        <div className="flex h-8 flex-1 items-center justify-center gap-1.5">
          {bars.map((height, idx) => (
            <motion.span
              key={idx}
              animate={{ height: `${height}%` }}
              transition={springTransition}
              className={`w-1.5 rounded-full ${
                recording ? 'bg-primary' : 'bg-muted-foreground/40'
              }`}
            />
          ))}
        </div>

        <span className="font-mono text-xs font-medium tabular-nums text-muted-foreground">
          {recording ? '00:18' : locale === 'en' ? 'Paused' : 'Tạm dừng'}
        </span>
      </div>
    </div>
  );
}
