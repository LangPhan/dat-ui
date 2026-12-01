'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useKinoTheme } from '@/components/theme-provider';
import { useLocale } from '@/components/locale-provider';

const STEPS_VI = [
  {
    num: '01',
    title: 'Chọn Preset màu',
    desc: 'Đồng bộ bảng màu Sáng/Tối qua biến CSS toàn cục.',
  },
  {
    num: '02',
    title: 'Tinh chỉnh lò xo',
    desc: 'Chọn độ cứng và giảm chấn phù hợp trải nghiệm di động.',
  },
  {
    num: '03',
    title: 'Cài bằng shadcn CLI',
    desc: 'Sao chép thẳng mã TypeScript sạch vào dự án của bạn.',
  },
];

const STEPS_EN = [
  {
    num: '01',
    title: 'Pick a Color Preset',
    desc: 'Sync Light & Dark palettes through global CSS variables.',
  },
  {
    num: '02',
    title: 'Tune Spring Physics',
    desc: 'Choose stiffness and damping tailored to mobile interaction.',
  },
  {
    num: '03',
    title: 'Add via shadcn CLI',
    desc: 'Copy clean TypeScript source directly into your project.',
  },
];

export function SpringStepperDemo() {
  const { springTransition } = useKinoTheme();
  const { locale } = useLocale();
  const [step, setStep] = React.useState(0);
  const [direction, setDirection] = React.useState(1);

  const steps = locale === 'en' ? STEPS_EN : STEPS_VI;

  const goTo = (next: number) => {
    setDirection(next > step ? 1 : -1);
    setStep(next);
  };

  const progress = (step + 1) / steps.length;

  return (
    <div className="w-full max-w-[290px] rounded-[var(--radius)] border border-border bg-surface p-4">
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span className="font-mono tabular-nums text-primary">
          {locale === 'en' ? `Step ${steps[step].num} / 03` : `Bước ${steps[step].num} / 03`}
        </span>
        <span className="font-mono tabular-nums">{Math.round(progress * 100)}%</span>
      </div>

      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface-muted">
        <motion.div
          className="h-full origin-left rounded-full bg-primary"
          animate={{ scaleX: progress }}
          transition={springTransition}
        />
      </div>

      <div className="relative mt-4 min-h-[68px] overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${locale}-${step}`}
            initial={{ opacity: 0, x: direction * 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -20 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-sm font-semibold text-foreground">{steps[step].title}</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              {steps[step].desc}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-3 flex items-center justify-between gap-2">
        <button
          type="button"
          disabled={step === 0}
          onClick={() => goTo(step - 1)}
          className="inline-flex min-h-[38px] items-center gap-1 rounded-[var(--radius)] border border-border bg-background px-3 text-xs font-medium text-foreground disabled:opacity-40"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {locale === 'en' ? 'Back' : 'Trước'}
        </button>
        <button
          type="button"
          onClick={() => goTo(step === steps.length - 1 ? 0 : step + 1)}
          className="inline-flex min-h-[38px] items-center gap-1 rounded-[var(--radius)] bg-primary px-3.5 text-xs font-medium text-primary-foreground"
        >
          {locale === 'en'
            ? step === steps.length - 1
              ? 'Restart'
              : 'Next'
            : step === steps.length - 1
              ? 'Làm lại'
              : 'Tiếp theo'}
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
