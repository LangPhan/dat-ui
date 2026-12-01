'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bookmark, Copy, Share2, Sparkles } from 'lucide-react';
import { useKinoTheme } from '@/components/theme-provider';
import { useLocale } from '@/components/locale-provider';

const RADIAL_ITEMS_VI = [
  { id: 'copy', label: 'Sao chép', icon: Copy, x: -58, y: -42 },
  { id: 'save', label: 'Lưu mẫu', icon: Bookmark, x: 0, y: -64 },
  { id: 'share', label: 'Chia sẻ', icon: Share2, x: 58, y: -42 },
];

const RADIAL_ITEMS_EN = [
  { id: 'copy', label: 'Copy', icon: Copy, x: -58, y: -42 },
  { id: 'save', label: 'Save', icon: Bookmark, x: 0, y: -64 },
  { id: 'share', label: 'Share', icon: Share2, x: 58, y: -42 },
];

export function RadialThumbMenuDemo() {
  const { springTransition } = useKinoTheme();
  const { locale } = useLocale();
  const [open, setOpen] = React.useState(false);
  const [pickedId, setPickedId] = React.useState<string | null>(null);

  const items = locale === 'en' ? RADIAL_ITEMS_EN : RADIAL_ITEMS_VI;
  const pickedItem = items.find((i) => i.id === pickedId);
  const statusText = pickedItem
    ? locale === 'en'
      ? `Selected: ${pickedItem.label}`
      : `Đã chọn: ${pickedItem.label}`
    : locale === 'en'
      ? 'Tap center to fan out thumb arc'
      : 'Chạm tâm để bung quạt ngón cái';

  return (
    <div className="flex w-full max-w-[270px] flex-col items-center gap-4">
      <div className="relative flex h-28 w-full items-end justify-center pb-1">
        <AnimatePresence>
          {open &&
            items.map((item) => {
              const Icon = item.icon;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  aria-label={item.label}
                  initial={{ opacity: 0, x: 0, y: 0, scale: 0.5 }}
                  animate={{ opacity: 1, x: item.x, y: item.y, scale: 1 }}
                  exit={{ opacity: 0, x: 0, y: 0, scale: 0.5 }}
                  transition={springTransition}
                  onClick={() => {
                    setPickedId(item.id);
                    setOpen(false);
                  }}
                  className="absolute bottom-2 flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-foreground shadow-sm hover:border-primary hover:text-primary"
                >
                  <Icon className="h-4 w-4" />
                </motion.button>
              );
            })}
        </AnimatePresence>

        <motion.button
          type="button"
          aria-expanded={open}
          aria-label={
            locale === 'en' ? 'Open radial arc menu' : 'Mở menu quạt vòng cung'
          }
          onClick={() => setOpen((v) => !v)}
          whileTap={{ scale: 0.9 }}
          transition={springTransition}
          className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md"
        >
          <Sparkles className="h-5 w-5" />
        </motion.button>
      </div>

      <p className="text-center text-xs text-muted-foreground">{statusText}</p>
    </div>
  );
}
