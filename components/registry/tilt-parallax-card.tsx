'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { Layers, Sparkles } from 'lucide-react';
import { useKinoTheme } from '@/components/theme-provider';
import { useLocale } from '@/components/locale-provider';

export function TiltParallaxCardDemo() {
  const { springTransition } = useKinoTheme();
  const { locale } = useLocale();
  const [tilt, setTilt] = React.useState({ rx: 0, ry: 0 });

  const presets =
    locale === 'en'
      ? [
          { label: 'Left', rx: 6, ry: -12 },
          { label: 'Center', rx: 0, ry: 0 },
          { label: 'Right', rx: -6, ry: 12 },
        ]
      : [
          { label: 'Trái', rx: 6, ry: -12 },
          { label: 'Giữa', rx: 0, ry: 0 },
          { label: 'Phải', rx: -6, ry: 12 },
        ];

  return (
    <div className="flex w-full max-w-[270px] flex-col items-center gap-3 [perspective:800px]">
      <motion.div
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const px = (e.clientX - rect.left) / rect.width - 0.5;
          const py = (e.clientY - rect.top) / rect.height - 0.5;
          setTilt({ rx: -py * 16, ry: px * 16 });
        }}
        onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
        animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
        transition={springTransition}
        className="w-full rounded-2xl border border-border bg-surface p-4 shadow-sm"
      >
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
            <Layers className="h-3.5 w-3.5 text-primary" />
            Spatial Depth
          </span>
          <Sparkles className="h-3.5 w-3.5 text-primary" />
        </div>
        <p className="mt-3 font-serif text-lg font-medium text-foreground">
          {locale === 'en' ? '3D Tilt Depth' : 'Chiều sâu nghiêng 3D'}
        </p>
        <p className="mt-1 font-mono text-[11px] tabular-nums text-muted-foreground">
          X: {Math.round(tilt.rx)}° · Y: {Math.round(tilt.ry)}°
        </p>
      </motion.div>

      <div className="flex items-center gap-1.5">
        {presets.map((preset) => (
          <button
            key={preset.label}
            type="button"
            onClick={() => setTilt({ rx: preset.rx, ry: preset.ry })}
            className="min-h-[34px] rounded-[var(--radius)] border border-border bg-surface px-3 text-xs font-medium text-foreground hover:bg-surface-muted"
          >
            {preset.label}
          </button>
        ))}
      </div>
    </div>
  );
}
