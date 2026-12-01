'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star } from 'lucide-react';
import { useKinoTheme } from '@/components/theme-provider';

const RATING_LABELS: Record<number, string> = {
  1: 'Cần cải thiện độ mượt',
  2: 'Tạm ổn trên màn hình nhỏ',
  3: 'Trải nghiệm khá tốt',
  4: 'Chuyển động rất mượt mà',
  5: 'Xuất sắc chuẩn ứng dụng gốc',
};

export function SpringRatingBarDemo() {
  const { springTransition } = useKinoTheme();
  const [rating, setRating] = React.useState(4);
  const [hovered, setHovered] = React.useState<number | null>(null);

  const activeValue = hovered ?? rating;

  return (
    <div className="flex w-full max-w-[270px] flex-col items-center gap-3 rounded-[var(--radius)] border border-border bg-surface p-4">
      <p className="text-xs font-medium text-muted-foreground">
        Đánh giá cảm giác chạm di động
      </p>

      <div
        role="radiogroup"
        aria-label="Đánh giá theo số sao"
        className="flex items-center gap-1.5"
      >
        {[1, 2, 3, 4, 5].map((star) => {
          const filled = star <= activeValue;
          return (
            <motion.button
              key={star}
              type="button"
              role="radio"
              aria-checked={rating === star}
              aria-label={`Chọn ${star} sao`}
              onMouseEnter={() => setHovered(star)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => setRating(star)}
              animate={{
                scale: star === activeValue ? 1.18 : filled ? 1.05 : 1,
                rotate: star === activeValue ? -6 : 0,
              }}
              whileTap={{ scale: 0.88 }}
              transition={springTransition}
              className="flex h-10 w-10 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-ring"
            >
              <Star
                className={`h-6 w-6 transition-colors ${
                  filled
                    ? 'fill-primary text-primary'
                    : 'fill-transparent text-muted-foreground/50'
                }`}
              />
            </motion.button>
          );
        })}
      </div>

      <div className="min-h-[22px] text-center">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={activeValue}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.16 }}
            className="text-xs font-semibold text-foreground"
          >
            {activeValue}/5 · {RATING_LABELS[activeValue]}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}
