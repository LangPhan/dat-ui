'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { Folder, FileCode2, Palette, Sparkles } from 'lucide-react';
import { useKinoTheme } from '@/components/theme-provider';

const TREE_ITEMS = [
  { id: 'f1', name: 'swipe-card-stack.tsx', folder: 'gesture', icon: FileCode2 },
  { id: 'f2', name: 'morphing-tabs.tsx', folder: 'navigation', icon: Sparkles },
  { id: 'f3', name: 'themes.ts', folder: 'presets', icon: Palette },
];

export function NestedTreeNavDemo({ instanceId = 'tree' }: { instanceId?: string }) {
  const { springTransition } = useKinoTheme();
  const [selected, setSelected] = React.useState('f1');

  return (
    <div className="w-full max-w-[280px] rounded-[var(--radius)] border border-border bg-surface p-3">
      <div className="flex items-center gap-2 px-2 pb-2 text-xs font-semibold text-foreground">
        <Folder className="h-3.5 w-3.5 text-primary" />
        <span>components/dat/</span>
      </div>

      <div className="ml-2.5 flex flex-col gap-1 border-l border-border pl-2.5">
        {TREE_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = item.id === selected;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelected(item.id)}
              className="relative flex min-h-[34px] items-center justify-between rounded-lg px-2.5 text-left text-xs"
            >
              {active && (
                <motion.span
                  layoutId={`tree-active-${instanceId}`}
                  transition={springTransition}
                  className="absolute inset-0 rounded-lg bg-accent-soft"
                />
              )}
              <span className="relative z-10 flex items-center gap-2 font-mono text-[11px] font-medium text-foreground">
                <Icon className="h-3.5 w-3.5 text-primary" />
                {item.name}
              </span>
              <span className="relative z-10 text-[10px] text-muted-foreground">
                {item.folder}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
