'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Eye, Layers, Terminal } from 'lucide-react';
import { useKinoTheme } from '@/components/theme-provider';
import { useLocale } from '@/components/locale-provider';

const ITEMS_VI = [
  { id: 'preview', label: 'Xem thử', icon: Eye },
  { id: 'code', label: 'Mã TSX', icon: Terminal },
  { id: 'tokens', label: 'Biến màu', icon: Layers },
];

const ITEMS_EN = [
  { id: 'preview', label: 'Preview', icon: Eye },
  { id: 'code', label: 'TSX Code', icon: Terminal },
  { id: 'tokens', label: 'Tokens', icon: Layers },
];

export function FloatingToolbarPillDemo({ instanceId = 'toolbar' }: { instanceId?: string }) {
  const { springTransition } = useKinoTheme();
  const { locale } = useLocale();
  const [active, setActive] = React.useState('preview');
  const [badgeCount, setBadgeCount] = React.useState(3);

  const items = locale === 'en' ? ITEMS_EN : ITEMS_VI;
  const activeItem = items.find((i) => i.id === active) ?? items[0];

  return (
    <div className="flex w-full max-w-[290px] flex-col items-center gap-3">
      <div className="inline-flex items-center gap-1 rounded-full border border-border bg-surface p-1.5 shadow-sm">
        {items.map((item) => {
          const Icon = item.icon;
          const isSelected = item.id === active;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActive(item.id);
                setBadgeCount((c) => (c % 9) + 1);
              }}
              className="relative z-10 inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3 text-xs font-medium whitespace-nowrap"
            >
              {isSelected && (
                <motion.span
                  layoutId={`toolbar-pill-${instanceId}`}
                  transition={springTransition}
                  className="absolute inset-0 -z-10 rounded-full bg-primary"
                />
              )}
              <Icon
                className={`h-3.5 w-3.5 ${
                  isSelected ? 'text-primary-foreground' : 'text-muted-foreground'
                }`}
              />
              <span
                className={
                  isSelected ? 'text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
                }
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.span
          key={`${locale}-${active}`}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          className="font-mono text-[11px] text-muted-foreground"
        >
          {locale === 'en'
            ? `Mode: ${activeItem.label} · ${badgeCount} saved edits`
            : `Chế độ: ${activeItem.label} · ${badgeCount} thay đổi đã lưu`}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}
