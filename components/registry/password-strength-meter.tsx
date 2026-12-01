'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Eye, EyeOff, ShieldCheck } from 'lucide-react';
import { useKinoTheme } from '@/components/theme-provider';
import { useLocale } from '@/components/locale-provider';

export function PasswordStrengthMeterDemo() {
  const { springTransition } = useKinoTheme();
  const { locale } = useLocale();
  const [pwd, setPwd] = React.useState('DatUI@2026!');
  const [visible, setVisible] = React.useState(false);

  const score = React.useMemo(() => {
    let s = 0;
    if (pwd.length >= 6) s += 1;
    if (/[A-Z]/.test(pwd)) s += 1;
    if (/[0-9]/.test(pwd)) s += 1;
    if (/[^A-Za-z0-9]/.test(pwd)) s += 1;
    return s;
  }, [pwd]);

  const labels =
    locale === 'en'
      ? ['Too short', 'Weak', 'Fair', 'Strong', 'High security']
      : ['Chưa đạt', 'Yếu', 'Trung bình', 'Khá mạnh', 'Chuẩn bảo mật cao'];

  return (
    <div className="flex w-full max-w-[280px] flex-col gap-3 rounded-2xl border border-border bg-surface p-3.5">
      <div className="flex items-center justify-between rounded-xl border border-border bg-background px-3 py-2">
        <input
          type={visible ? 'text' : 'password'}
          value={pwd}
          aria-label={
            locale === 'en'
              ? 'Enter password to check strength'
              : 'Nhập mật khẩu kiểm tra độ mạnh'
          }
          onChange={(e) => setPwd(e.target.value)}
          placeholder={locale === 'en' ? 'Enter password...' : 'Nhập mật khẩu...'}
          className="w-full bg-transparent font-mono text-xs text-foreground focus:outline-none"
        />
        <button
          type="button"
          aria-label={
            locale === 'en'
              ? visible
                ? 'Hide password'
                : 'Show password'
              : visible
                ? 'Ẩn mật khẩu'
                : 'Hiện mật khẩu'
          }
          onClick={() => setVisible((v) => !v)}
          className="ml-2 text-muted-foreground hover:text-foreground"
        >
          {visible ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
        </button>
      </div>

      <div className="grid grid-cols-4 gap-1.5">
        {[1, 2, 3, 4].map((level) => {
          const active = score >= level;
          return (
            <div key={level} className="h-1.5 overflow-hidden rounded-full bg-surface-muted">
              <motion.div
                initial={false}
                animate={{ scaleX: active ? 1 : 0 }}
                transition={springTransition}
                className="h-full origin-left rounded-full bg-primary"
              />
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-between text-xs">
        <AnimatePresence mode="wait">
          <motion.span
            key={`${locale}-${score}`}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="inline-flex items-center gap-1.5 font-medium text-foreground"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-primary" />
            {labels[score]}
          </motion.span>
        </AnimatePresence>
        <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
          {score}/4
        </span>
      </div>
    </div>
  );
}
