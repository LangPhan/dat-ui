'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { Home, Layers, Palette, Smartphone, Terminal } from 'lucide-react';
import { useKinoTheme } from '@/components/theme-provider';
import { useLocale } from '@/components/locale-provider';

const DOCK_ITEMS_VI = [
  { id: 'home', label: 'Trang chủ', icon: Home },
  { id: 'blocks', label: 'Khối UI', icon: Layers },
  { id: 'theme', label: 'Preset màu', icon: Palette },
  { id: 'mobile', label: 'Di động', icon: Smartphone },
  { id: 'cli', label: 'Cài CLI', icon: Terminal },
];

const DOCK_ITEMS_EN = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'blocks', label: 'Blocks', icon: Layers },
  { id: 'theme', label: 'Presets', icon: Palette },
  { id: 'mobile', label: 'Mobile', icon: Smartphone },
  { id: 'cli', label: 'CLI', icon: Terminal },
];

export function ElasticDockDemo() {
  const { springTransition } = useKinoTheme();
  const { locale } = useLocale();
  const [activeId, setActiveId] = React.useState('theme');
  const [hoveredId, setHoveredId] = React.useState<string | null>(null);

  const dockItems = locale === 'en' ? DOCK_ITEMS_EN : DOCK_ITEMS_VI;
  const activeItem = dockItems.find((item) => item.id === activeId) ?? dockItems[0];

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="text-xs text-muted-foreground">
        {locale === 'en' ? 'Selected:' : 'Đang chọn:'}{' '}
        <span className="font-medium text-foreground">{activeItem.label}</span>
      </div>
      <div className="inline-flex items-end gap-1.5 rounded-2xl border border-border bg-surface p-2 shadow-xs">
        {dockItems.map((item, idx) => {
          const Icon = item.icon;
          const hoveredIdx = dockItems.findIndex((entry) => entry.id === hoveredId);
          const distance = hoveredIdx === -1 ? 99 : Math.abs(hoveredIdx - idx);
          const scale = distance === 0 ? 1.22 : distance === 1 ? 1.08 : 1;
          const isActive = item.id === activeId;

          return (
            <motion.button
              key={item.id}
              type="button"
              aria-label={locale === 'en' ? `Select ${item.label}` : `Chọn ${item.label}`}
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => setActiveId(item.id)}
              animate={{ scale, y: distance === 0 ? -5 : 0 }}
              whileTap={{ scale: 0.9 }}
              transition={springTransition}
              className={
                isActive
                  ? 'flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground'
                  : 'flex h-11 w-11 items-center justify-center rounded-xl bg-surface-muted text-muted-foreground hover:text-foreground'
              }
            >
              <Icon className="h-4 w-4" />
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
