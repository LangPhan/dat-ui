'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, Heart, Home, User } from 'lucide-react';
import { useKinoTheme } from '@/components/theme-provider';
import { useLocale } from '@/components/locale-provider';

const NAV_DESTINATIONS_VI = [
  { id: 'home', label: 'Trang chủ', icon: Home, hint: 'Bảng tin cập nhật mỗi ngày' },
  { id: 'explore', label: 'Khám phá', icon: Compass, hint: 'Xu hướng giao diện di động' },
  { id: 'saved', label: 'Đã lưu', icon: Heart, hint: 'Bộ sưu tập preset yêu thích' },
  { id: 'profile', label: 'Tài khoản', icon: User, hint: 'Cài đặt đồng bộ thiết bị' },
];

const NAV_DESTINATIONS_EN = [
  { id: 'home', label: 'Home', icon: Home, hint: 'Daily feed updates' },
  { id: 'explore', label: 'Explore', icon: Compass, hint: 'Mobile UI motion trends' },
  { id: 'saved', label: 'Saved', icon: Heart, hint: 'Favorite preset collection' },
  { id: 'profile', label: 'Account', icon: User, hint: 'Cross-device sync settings' },
];

export function ExpandableNavBarDemo({ instanceId = 'exp-nav' }: { instanceId?: string }) {
  const { springTransition } = useKinoTheme();
  const { locale } = useLocale();
  const [active, setActive] = React.useState('home');

  const destinations = locale === 'en' ? NAV_DESTINATIONS_EN : NAV_DESTINATIONS_VI;
  const current = destinations.find((d) => d.id === active) ?? destinations[0];

  return (
    <div className="flex w-full max-w-[290px] flex-col items-center gap-3">
      <div className="w-full rounded-[var(--radius)] border border-border bg-surface px-3.5 py-2.5 text-center text-xs text-muted-foreground">
        <span className="font-medium text-foreground">{current.label}:</span> {current.hint}
      </div>

      <nav
        aria-label={
          locale === 'en' ? 'Expandable navigation bar' : 'Thanh điều hướng co giãn'
        }
        className="flex items-center gap-1.5 rounded-full border border-border bg-surface p-1.5 shadow-sm"
      >
        {destinations.map((item) => {
          const Icon = item.icon;
          const isSelected = active === item.id;
          return (
            <motion.button
              key={item.id}
              type="button"
              layout
              aria-label={item.label}
              aria-current={isSelected ? 'page' : undefined}
              onClick={() => setActive(item.id)}
              transition={springTransition}
              className="relative flex min-h-[40px] items-center justify-center gap-1.5 rounded-full px-3 text-xs font-medium"
            >
              {isSelected && (
                <motion.span
                  layoutId={`expandable-nav-pill-${instanceId}`}
                  transition={springTransition}
                  className="absolute inset-0 rounded-full bg-primary"
                />
              )}
              <Icon
                className={
                  isSelected
                    ? 'relative z-10 h-4 w-4 text-primary-foreground'
                    : 'relative z-10 h-4 w-4 text-muted-foreground'
                }
              />
              <AnimatePresence initial={false}>
                {isSelected && (
                  <motion.span
                    initial={{ opacity: 0, width: 0 }}
                    animate={{ opacity: 1, width: 'auto' }}
                    exit={{ opacity: 0, width: 0 }}
                    transition={{ duration: 0.16 }}
                    className="relative z-10 overflow-hidden whitespace-nowrap text-primary-foreground"
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </nav>
    </div>
  );
}
