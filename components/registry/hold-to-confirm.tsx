'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { Check, Fingerprint, RotateCcw } from 'lucide-react';
import { useKinoTheme } from '@/components/theme-provider';
import { useLocale } from '@/components/locale-provider';

export function HoldToConfirmDemo() {
  const { springTransition } = useKinoTheme();
  const { locale } = useLocale();
  const [holding, setHolding] = React.useState(false);
  const [confirmed, setConfirmed] = React.useState(false);
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const copy =
    locale === 'en'
      ? {
          unlocked: 'Security unlocked',
          holding: 'Keep holding...',
          idle: 'Hold to unlock',
          hintConfirmed: 'Verification complete',
          hintIdle: 'Tap or hold 0.9s',
          reset: 'Reset',
        }
      : {
          unlocked: 'Đã mở khóa bảo mật',
          holding: 'Giữ thêm chút nữa...',
          idle: 'Nhấn giữ để mở khóa',
          hintConfirmed: 'Hoàn tất xác thực',
          hintIdle: 'Chạm hoặc giữ 0.9s',
          reset: 'Đặt lại',
        };

  const startHold = () => {
    if (confirmed) return;
    setHolding(true);
    timerRef.current = setTimeout(() => {
      setHolding(false);
      setConfirmed(true);
    }, 900);
  };

  const cancelHold = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setHolding(false);
  };

  React.useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <div className="flex w-full max-w-[270px] flex-col items-center gap-3">
      <motion.button
        type="button"
        onPointerDown={startHold}
        onPointerUp={cancelHold}
        onPointerLeave={cancelHold}
        onClick={() => {
          if (!holding && !confirmed) setConfirmed(true);
        }}
        whileTap={{ scale: 0.96 }}
        transition={springTransition}
        className="relative flex min-h-[48px] w-full items-center justify-center gap-2 overflow-hidden rounded-[var(--radius)] border border-border bg-surface px-4 text-xs font-semibold text-foreground shadow-xs select-none"
      >
        <motion.span
          initial={false}
          animate={{ scaleX: confirmed ? 1 : holding ? 1 : 0 }}
          transition={
            confirmed
              ? springTransition
              : holding
                ? { duration: 0.9, ease: 'linear' }
                : { duration: 0.2 }
          }
          className="pointer-events-none absolute inset-0 origin-left bg-primary"
        />
        <span
          className={`relative z-10 inline-flex items-center gap-2 transition-colors ${
            confirmed || holding ? 'text-primary-foreground' : 'text-foreground'
          }`}
        >
          {confirmed ? (
            <>
              <Check className="h-4 w-4" />
              {copy.unlocked}
            </>
          ) : (
            <>
              <Fingerprint className="h-4 w-4 text-primary" />
              {holding ? copy.holding : copy.idle}
            </>
          )}
        </span>
      </motion.button>

      <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
        <span>{confirmed ? copy.hintConfirmed : copy.hintIdle}</span>
        {confirmed && (
          <button
            type="button"
            onClick={() => setConfirmed(false)}
            className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
          >
            <RotateCcw className="h-3 w-3" />
            {copy.reset}
          </button>
        )}
      </div>
    </div>
  );
}
