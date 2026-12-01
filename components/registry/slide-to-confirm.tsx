'use client';

import * as React from 'react';
import { animate, motion, useMotionValue, useTransform } from 'motion/react';
import { ArrowRight, Check, RotateCcw } from 'lucide-react';
import { useKinoTheme } from '@/components/theme-provider';
import { useLocale } from '@/components/locale-provider';

const TRACK_TRAVEL = 190;

export function SlideToConfirmDemo() {
  const { springTransition } = useKinoTheme();
  const { locale } = useLocale();
  const [confirmed, setConfirmed] = React.useState(false);
  const x = useMotionValue(0);
  const fillWidth = useTransform(x, [0, TRACK_TRAVEL], ['48px', '238px']);
  const hintOpacity = useTransform(x, [0, TRACK_TRAVEL * 0.6], [1, 0]);
  const hintShift = useTransform(x, [0, TRACK_TRAVEL], [0, 14]);

  const copy =
    locale === 'en'
      ? {
          prompt: 'Slide to confirm $49',
          confirmed: 'Transaction confirmed',
          ariaLabel: 'Slide right to confirm transaction',
          quickConfirm: 'Quick confirm',
          reset: 'Slide again',
        }
      : {
          prompt: 'Trượt để xác nhận 1.250k',
          confirmed: 'Đã xác nhận giao dịch',
          ariaLabel: 'Kéo sang phải để xác nhận giao dịch',
          quickConfirm: 'Xác nhận nhanh',
          reset: 'Thử trượt lại',
        };

  const handleConfirm = React.useCallback(() => {
    setConfirmed(true);
    animate(x, TRACK_TRAVEL, {
      type: 'spring',
      stiffness: springTransition.stiffness,
      damping: springTransition.damping,
    });
  }, [x, springTransition.stiffness, springTransition.damping]);

  const handleReset = React.useCallback(() => {
    setConfirmed(false);
    animate(x, 0, {
      type: 'spring',
      stiffness: springTransition.stiffness,
      damping: springTransition.damping,
    });
  }, [x, springTransition.stiffness, springTransition.damping]);

  return (
    <div className="flex w-full max-w-[260px] flex-col items-center gap-3">
      <div className="relative flex h-13 w-[246px] items-center overflow-hidden rounded-full border border-border bg-surface p-1 shadow-2xs select-none touch-pan-y">
        {/* Progressive Left Track Fill */}
        <motion.div
          style={{ width: confirmed ? '100%' : fillWidth }}
          className="pointer-events-none absolute inset-y-1 left-1 rounded-full bg-accent-soft transition-colors"
        />

        {/* Slide Hint Label */}
        {!confirmed && (
          <motion.span
            style={{ opacity: hintOpacity, x: hintShift }}
            className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center pl-10 text-xs font-medium text-muted-foreground"
          >
            {copy.prompt}
          </motion.span>
        )}

        {/* Confirmed State Label */}
        {confirmed && (
          <motion.span
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={springTransition}
            className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center pr-10 text-xs font-semibold text-accent-foreground"
          >
            {copy.confirmed}
          </motion.span>
        )}

        {/* Draggable Thumb Handle (stays mounted from left=4px to right) */}
        <motion.div
          role="slider"
          tabIndex={0}
          aria-label={copy.ariaLabel}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={confirmed ? 100 : 0}
          drag={confirmed ? false : 'x'}
          dragConstraints={{ left: 0, right: TRACK_TRAVEL }}
          dragElastic={0.04}
          dragMomentum={false}
          style={{ x }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') {
              e.preventDefault();
              handleConfirm();
            }
          }}
          onDragEnd={(_, info) => {
            if (x.get() > TRACK_TRAVEL * 0.62 || info.offset.x > TRACK_TRAVEL * 0.62 || info.velocity.x > 360) {
              handleConfirm();
            } else {
              animate(x, 0, {
                type: 'spring',
                stiffness: springTransition.stiffness,
                damping: springTransition.damping,
              });
            }
          }}
          whileTap={confirmed ? undefined : { scale: 0.94 }}
          className={`absolute top-1 left-1 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm ${
            confirmed ? 'cursor-default' : 'cursor-grab active:cursor-grabbing'
          }`}
        >
          {confirmed ? (
            <Check className="h-4 w-4" />
          ) : (
            <ArrowRight className="h-4 w-4" />
          )}
        </motion.div>
      </div>

      <div className="flex items-center gap-2">
        {!confirmed ? (
          <button
            type="button"
            onClick={handleConfirm}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-[var(--radius)] border border-border bg-surface px-3 text-xs font-medium text-foreground transition-colors hover:bg-surface-muted"
          >
            {copy.quickConfirm}
          </button>
        ) : (
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-[var(--radius)] border border-border bg-surface px-3 text-xs font-medium text-foreground transition-colors hover:bg-surface-muted"
          >
            <RotateCcw className="h-3.5 w-3.5 text-primary" />
            {copy.reset}
          </button>
        )}
      </div>
    </div>
  );
}
