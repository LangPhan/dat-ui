'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Check, Loader2 } from 'lucide-react';
import { useKinoTheme } from '@/components/theme-provider';
import { useLocale } from '@/components/locale-provider';

export function MagneticButtonDemo() {
  const { springTransition } = useKinoTheme();
  const { locale } = useLocale();
  const [status, setStatus] = React.useState<'idle' | 'loading' | 'done'>('idle');
  const [offset, setOffset] = React.useState({ x: 0, y: 0 });
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const copy =
    locale === 'en'
      ? {
          loading: 'Installing...',
          done: 'Added successfully',
          idle: 'Add to project',
          hint: 'Hover or click to preview state transitions',
        }
      : {
          loading: 'Đang cài đặt...',
          done: 'Đã thêm thành công',
          idle: 'Thêm vào dự án',
          hint: 'Di chuột hoặc nhấn thử để xem chuyển trạng thái',
        };

  React.useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleTrigger = () => {
    if (status === 'loading') return;
    setStatus('loading');
    timerRef.current = setTimeout(() => {
      setStatus('done');
      timerRef.current = setTimeout(() => {
        setStatus('idle');
      }, 1500);
    }, 600);
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <motion.button
        type="button"
        onClick={handleTrigger}
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const x = (e.clientX - rect.left - rect.width / 2) * 0.16;
          const y = (e.clientY - rect.top - rect.height / 2) * 0.16;
          setOffset({ x, y });
        }}
        onMouseLeave={() => setOffset({ x: 0, y: 0 })}
        animate={{ x: offset.x, y: offset.y }}
        whileTap={{ scale: 0.96 }}
        transition={springTransition}
        className="inline-flex min-h-[44px] min-w-[200px] items-center justify-center rounded-[var(--radius)] bg-primary px-5 text-sm font-medium text-primary-foreground shadow-xs whitespace-nowrap"
      >
        <AnimatePresence mode="wait" initial={false}>
          {status === 'loading' ? (
            <motion.span
              key="loading"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.14 }}
              className="inline-flex items-center gap-2"
            >
              <Loader2 className="h-4 w-4 animate-spin" />
              {copy.loading}
            </motion.span>
          ) : status === 'done' ? (
            <motion.span
              key="done"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.14 }}
              className="inline-flex items-center gap-2"
            >
              <Check className="h-4 w-4" />
              {copy.done}
            </motion.span>
          ) : (
            <motion.span
              key="idle"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.14 }}
              className="inline-flex items-center gap-2"
            >
              {copy.idle}
              <ArrowUpRight className="h-4 w-4" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
      <p className="text-xs text-muted-foreground">
        {copy.hint}
      </p>
    </div>
  );
}
