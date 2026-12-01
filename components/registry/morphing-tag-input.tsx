'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Plus, X } from 'lucide-react';
import { useKinoTheme } from '@/components/theme-provider';
import { useLocale } from '@/components/locale-provider';

const SUGGESTED_TAGS = ['Motion 60fps', 'Tailwind v4', 'shadcn CLI', 'Mobile 44px'];

export function MorphingTagInputDemo() {
  const { springTransition } = useKinoTheme();
  const { locale } = useLocale();
  const [tags, setTags] = React.useState<string[]>(['Motion 60fps', 'Tailwind v4']);

  const toggleTag = (tag: string) => {
    setTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  return (
    <div className="flex w-full max-w-[290px] flex-col gap-3 rounded-2xl border border-border bg-surface p-3.5">
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold text-foreground">
          {locale === 'en' ? 'Selected tech tags' : 'Thẻ kỹ thuật đã chọn'}
        </span>
        <span className="font-mono text-[11px] tabular-nums text-primary">
          {tags.length}/{SUGGESTED_TAGS.length}
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        <AnimatePresence initial={false} mode="popLayout">
          {SUGGESTED_TAGS.map((tag) => {
            const active = tags.includes(tag);
            return (
              <motion.button
                key={tag}
                layout
                type="button"
                aria-pressed={active}
                onClick={() => toggleTag(tag)}
                whileTap={{ scale: 0.94 }}
                transition={springTransition}
                className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-full px-3 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-primary text-primary-foreground'
                    : 'border border-border bg-background text-muted-foreground hover:text-foreground'
                }`}
              >
                {active ? <Check className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
                <span>{tag}</span>
                {active && <X className="h-3 w-3 opacity-75" />}
              </motion.button>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
