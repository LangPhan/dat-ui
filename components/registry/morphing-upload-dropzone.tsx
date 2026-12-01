'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, CloudUpload, Loader2, RotateCcw } from 'lucide-react';
import { useKinoTheme } from '@/components/theme-provider';
import { useLocale } from '@/components/locale-provider';

export function MorphingUploadDropzoneDemo() {
  const { springTransition } = useKinoTheme();
  const { locale } = useLocale();
  const [phase, setPhase] = React.useState<'idle' | 'uploading' | 'done'>('idle');

  const copy =
    locale === 'en'
      ? {
          prompt: 'Upload theme.json configuration',
          chooseFile: 'Choose sample file',
          syncing: 'Syncing design tokens...',
          done: 'Uploaded theme-indigo.json (4.2 KB)',
          another: 'Upload another file',
        }
      : {
          prompt: 'Tải lên cấu hình theme.json',
          chooseFile: 'Chọn tệp mẫu',
          syncing: 'Đang đồng bộ token...',
          done: 'Đã tải theme-indigo.json (4.2 KB)',
          another: 'Tải tệp khác',
        };

  const triggerUpload = () => {
    if (phase === 'uploading') return;
    setPhase('uploading');
    setTimeout(() => setPhase('done'), 700);
  };

  return (
    <div className="flex w-full max-w-[280px] flex-col gap-2.5">
      <motion.div
        layout
        transition={springTransition}
        className="flex min-h-[116px] flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-surface p-4 text-center"
      >
        <AnimatePresence mode="wait" initial={false}>
          {phase === 'idle' && (
            <motion.div
              key="idle"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex flex-col items-center gap-2"
            >
              <CloudUpload className="h-6 w-6 text-primary" />
              <p className="text-xs font-medium text-foreground">
                {copy.prompt}
              </p>
              <button
                type="button"
                onClick={triggerUpload}
                className="min-h-[34px] rounded-lg bg-primary px-3.5 text-xs font-medium text-primary-foreground"
              >
                {copy.chooseFile}
              </button>
            </motion.div>
          )}

          {phase === 'uploading' && (
            <motion.div
              key="uploading"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="flex w-full flex-col items-center gap-2"
            >
              <Loader2 className="h-5 w-5 animate-spin text-primary" />
              <p className="text-xs font-medium text-foreground">{copy.syncing}</p>
              <div className="h-1.5 w-44 overflow-hidden rounded-full bg-surface-muted">
                <motion.div
                  initial={{ scaleX: 0.15 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.65 }}
                  className="h-full origin-left rounded-full bg-primary"
                />
              </div>
            </motion.div>
          )}

          {phase === 'done' && (
            <motion.div
              key="done"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={springTransition}
              className="flex flex-col items-center gap-2"
            >
              <CheckCircle2 className="h-6 w-6 text-primary" />
              <p className="text-xs font-semibold text-foreground">
                {copy.done}
              </p>
              <button
                type="button"
                onClick={() => setPhase('idle')}
                className="inline-flex min-h-[32px] items-center gap-1 rounded-lg border border-border bg-background px-2.5 text-xs font-medium text-foreground hover:bg-surface-muted"
              >
                <RotateCcw className="h-3 w-3" /> {copy.another}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
