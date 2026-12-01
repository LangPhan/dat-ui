'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { useLocale } from '@/components/locale-provider';

const ACCORDION_ITEMS_VI = [
  {
    id: 'a1',
    title: 'Có dùng được với Tailwind v4 không?',
    body: 'Hoàn toàn tương thích Tailwind v4 và biến CSS động, không cần cấu hình thêm plugin.',
  },
  {
    id: 'a2',
    title: 'Hiệu năng trên điện thoại ra sao?',
    body: 'Chỉ animate transform và opacity kết hợp reduced-motion để giữ ổn định 60 FPS.',
  },
];

const ACCORDION_ITEMS_EN = [
  {
    id: 'a1',
    title: 'Does it work with Tailwind v4?',
    body: 'Fully compatible with Tailwind v4 and semantic CSS variables—no extra plugins required.',
  },
  {
    id: 'a2',
    title: 'How is mobile performance?',
    body: 'Animates only transform and opacity with automatic reduced-motion support for steady 60 FPS.',
  },
];

export function TactileAccordionDemo() {
  const { locale } = useLocale();
  const [openId, setOpenId] = React.useState<string | null>('a1');
  const items = locale === 'en' ? ACCORDION_ITEMS_EN : ACCORDION_ITEMS_VI;

  return (
    <div className="w-full max-w-[300px] divide-y divide-border rounded-[var(--radius)] border border-border bg-surface">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="flex min-h-[46px] w-full items-center justify-between gap-2 px-3.5 py-2.5 text-left text-xs font-medium text-foreground transition-colors hover:bg-surface-muted/60"
            >
              <span>{item.title}</span>
              <motion.span
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.2 }}
                className="shrink-0 text-muted-foreground"
              >
                <ChevronDown className="h-4 w-4" />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <p className="px-3.5 pb-3 text-xs leading-relaxed text-muted-foreground">
                    {item.body}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
