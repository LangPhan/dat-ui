'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, RotateCcw, ShieldCheck } from 'lucide-react';
import { useKinoTheme } from '@/components/theme-provider';
import { useLocale } from '@/components/locale-provider';

const OTP_LENGTH = 4;

export function AnimatedOtpInputDemo() {
  const { springTransition } = useKinoTheme();
  const { locale } = useLocale();
  const [digits, setDigits] = React.useState<string[]>(['4', '8', '', '']);
  const [verified, setVerified] = React.useState(false);
  const inputsRef = React.useRef<Array<HTMLInputElement | null>>([]);

  const copy =
    locale === 'en'
      ? {
          valid: 'Valid OTP code (4829)',
          prompt: 'Enter 4-digit verification code',
          digitAriaPrefix: 'OTP digit',
          fillDemo: 'Fill demo code',
          clearAria: 'Clear OTP code',
          clear: 'Clear',
        }
      : {
          valid: 'Mã OTP hợp lệ (4829)',
          prompt: 'Nhập mã xác thực 4 số',
          digitAriaPrefix: 'Chữ số OTP thứ',
          fillDemo: 'Điền mã mẫu',
          clearAria: 'Xóa mã OTP',
          clear: 'Xóa',
        };

  const handleDigitChange = (index: number, raw: string) => {
    const clean = raw.replace(/\D/g, '').slice(-1);
    const next = [...digits];
    next[index] = clean;
    setDigits(next);
    const isComplete = next.every((d) => d !== '');
    setVerified(isComplete);
    if (clean && index < OTP_LENGTH - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const fillDemoCode = () => {
    setDigits(['4', '8', '2', '9']);
    setVerified(true);
  };

  const clearCode = () => {
    setDigits(['', '', '', '']);
    setVerified(false);
    inputsRef.current[0]?.focus();
  };

  return (
    <div className="flex w-full max-w-[270px] flex-col items-center gap-3.5 rounded-[var(--radius)] border border-border bg-surface p-4">
      <div className="flex items-center gap-1.5 text-xs font-medium text-foreground">
        {verified ? (
          <>
            <CheckCircle2 className="h-4 w-4 text-primary" />
            <span>{copy.valid}</span>
          </>
        ) : (
          <>
            <ShieldCheck className="h-4 w-4 text-primary" />
            <span>{copy.prompt}</span>
          </>
        )}
      </div>

      <div className="flex items-center gap-2.5">
        {digits.map((digit, idx) => (
          <motion.div
            key={idx}
            animate={{
              scale: digit ? 1.04 : 1,
              y: digit ? -2 : 0,
            }}
            transition={springTransition}
          >
            <input
              ref={(el) => {
                inputsRef.current[idx] = el;
              }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              aria-label={`${copy.digitAriaPrefix} ${idx + 1}`}
              onChange={(e) => handleDigitChange(idx, e.target.value)}
              onKeyDown={(e) => handleKeyDown(idx, e)}
              className={`h-12 w-11 rounded-[var(--radius)] border text-center font-mono text-lg font-semibold tabular-nums transition-colors focus:border-primary focus:outline-none ${
                digit
                  ? 'border-primary bg-accent-soft/60 text-foreground'
                  : 'border-border bg-background text-foreground'
              }`}
            />
          </motion.div>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={fillDemoCode}
          className="inline-flex min-h-[36px] items-center rounded-[var(--radius)] bg-primary px-3 text-xs font-medium text-primary-foreground"
        >
          {copy.fillDemo}
        </button>
        <button
          type="button"
          onClick={clearCode}
          aria-label={copy.clearAria}
          className="inline-flex min-h-[36px] items-center gap-1 rounded-[var(--radius)] border border-border bg-background px-2.5 text-xs font-medium text-foreground hover:bg-surface-muted"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          {copy.clear}
        </button>
      </div>
    </div>
  );
}
