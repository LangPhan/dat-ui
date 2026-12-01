'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, X } from 'lucide-react';
import { useKinoTheme } from '@/components/theme-provider';
import { useLocale } from '@/components/locale-provider';

const QUICK_TAGS = ['Swipe Card', 'Bottom Sheet', 'Theme Studio'];

export function MorphingSearchBarDemo() {
  const { springTransition } = useKinoTheme();
  const { locale } = useLocale();
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState('');

  const copy =
    locale === 'en'
      ? {
          trigger: 'Quick search...',
          ariaInput: 'Expanded search input',
          placeholder: 'Type component name...',
          ariaClose: 'Close search bar',
        }
      : {
          trigger: 'Tìm nhanh component...',
          ariaInput: 'Ô tìm kiếm mở rộng',
          placeholder: 'Gõ tên component...',
          ariaClose: 'Đóng thanh tìm kiếm',
        };

  return (
    <div className="flex w-full max-w-[280px] flex-col items-center gap-3">
      <motion.div
        layout
        transition={springTransition}
        className={`flex items-center overflow-hidden rounded-full border border-border bg-surface shadow-xs ${
          open ? 'w-full px-3 py-1.5' : 'px-3.5 py-2'
        }`}
      >
        <Search className="h-4 w-4 shrink-0 text-primary" />
        {!open ? (
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="ml-2 text-xs font-medium text-foreground"
          >
            {copy.trigger}
          </button>
        ) : (
          <div className="ml-2 flex flex-1 items-center gap-1.5">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label={copy.ariaInput}
              placeholder={copy.placeholder}
              className="w-full bg-transparent text-xs text-foreground placeholder:text-muted-foreground focus:outline-none"
            />
            <button
              type="button"
              aria-label={copy.ariaClose}
              onClick={() => {
                setOpen(false);
                setQuery('');
              }}
              className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-surface-muted text-muted-foreground hover:text-foreground"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={springTransition}
            className="flex flex-wrap justify-center gap-1.5"
          >
            {QUICK_TAGS.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setQuery(tag)}
                className="rounded-full border border-border bg-surface px-2.5 py-1 text-[11px] text-muted-foreground hover:border-primary hover:text-foreground"
              >
                {tag}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
