'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { Bell, BellOff, Sparkles, VolumeX } from 'lucide-react';
import { useKinoTheme } from '@/components/theme-provider';
import { useLocale } from '@/components/locale-provider';

export function TactileSwitchDemo() {
  const { springTransition } = useKinoTheme();
  const { locale } = useLocale();
  const [haptics, setHaptics] = React.useState(true);
  const [alerts, setAlerts] = React.useState(false);

  const items =
    locale === 'en'
      ? [
          {
            id: 'haptics',
            label: 'Motion feedback',
            detail: haptics ? 'Smooth springs enabled' : 'Motion paused',
            checked: haptics,
            onToggle: () => setHaptics((v) => !v),
            OnIcon: Sparkles,
            OffIcon: VolumeX,
          },
          {
            id: 'alerts',
            label: 'Release notifications',
            detail: alerts ? 'Notify on new releases' : 'Quiet mode',
            checked: alerts,
            onToggle: () => setAlerts((v) => !v),
            OnIcon: Bell,
            OffIcon: BellOff,
          },
        ]
      : [
          {
            id: 'haptics',
            label: 'Phản hồi chuyển động',
            detail: haptics ? 'Đang bật lò xo mượt' : 'Đã tạm tắt hiệu ứng',
            checked: haptics,
            onToggle: () => setHaptics((v) => !v),
            OnIcon: Sparkles,
            OffIcon: VolumeX,
          },
          {
            id: 'alerts',
            label: 'Thông báo bản phát hành',
            detail: alerts ? 'Nhận tin khi có bản mới' : 'Chế độ yên lặng',
            checked: alerts,
            onToggle: () => setAlerts((v) => !v),
            OnIcon: Bell,
            OffIcon: BellOff,
          },
        ];

  return (
    <div className="flex w-full max-w-[290px] flex-col gap-2.5">
      {items.map((item) => {
        const Icon = item.checked ? item.OnIcon : item.OffIcon;
        return (
          <div
            key={item.id}
            className="flex items-center justify-between gap-3 rounded-[var(--radius)] border border-border bg-surface px-3.5 py-3"
          >
            <div className="min-w-0">
              <p className="text-xs font-semibold text-foreground">{item.label}</p>
              <p className="text-[11px] text-muted-foreground">{item.detail}</p>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={item.checked}
              aria-label={item.label}
              onClick={item.onToggle}
              className={`relative flex h-8 w-14 shrink-0 items-center rounded-full p-1 transition-colors ${
                item.checked ? 'justify-end bg-primary' : 'justify-start bg-surface-muted border border-border'
              }`}
            >
              <motion.span
                layout
                transition={springTransition}
                className={`flex h-6 w-6 items-center justify-center rounded-full shadow-xs ${
                  item.checked
                    ? 'bg-primary-foreground text-primary'
                    : 'bg-surface text-muted-foreground'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
              </motion.span>
            </button>
          </div>
        );
      })}
    </div>
  );
}
