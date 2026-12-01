'use client';

import * as React from 'react';
import { useSpring, useMotionValueEvent } from 'motion/react';
import { Minus, Plus, Shuffle } from 'lucide-react';
import { useKinoTheme } from '@/components/theme-provider';
import { useLocale } from '@/components/locale-provider';

export function NumberTickerDemo() {
  const { motionProfile } = useKinoTheme();
  const { locale, numberLocale } = useLocale();
  const [target, setTarget] = React.useState(12840);
  const spring = useSpring(target, {
    stiffness: Math.min(motionProfile.stiffness, 260),
    damping: motionProfile.damping,
  });
  const [display, setDisplay] = React.useState(target);

  React.useEffect(() => {
    spring.set(target);
  }, [spring, target]);

  useMotionValueEvent(spring, 'change', (latest) => {
    setDisplay(Math.round(latest));
  });

  return (
    <div className="flex w-full max-w-[280px] flex-col items-center gap-3.5 rounded-[var(--radius)] border border-border bg-surface p-4">
      <div className="text-xs text-muted-foreground">
        {locale === 'en' ? 'Registry installs this month' : 'Lượt tải Registry tháng này'}
      </div>
      <div className="font-mono text-3xl font-semibold tracking-tight tabular-nums text-foreground">
        {display.toLocaleString(numberLocale)}
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label={locale === 'en' ? 'Decrease by 500' : 'Giảm 500'}
          onClick={() => setTarget((v) => Math.max(0, v - 500))}
          className="flex h-10 w-10 items-center justify-center rounded-[var(--radius)] border border-border bg-background text-foreground transition-colors hover:bg-surface-muted"
        >
          <Minus className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => setTarget((v) => (v > 25000 ? 8420 : v + 4350))}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[var(--radius)] bg-primary px-3 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90 whitespace-nowrap"
        >
          <Shuffle className="h-3.5 w-3.5" />
          {locale === 'en' ? 'Randomize' : 'Đổi số'}
        </button>
        <button
          type="button"
          aria-label={locale === 'en' ? 'Increase by 500' : 'Tăng 500'}
          onClick={() => setTarget((v) => v + 500)}
          className="flex h-10 w-10 items-center justify-center rounded-[var(--radius)] border border-border bg-background text-foreground transition-colors hover:bg-surface-muted"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
