'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { Clock } from 'lucide-react';
import { useKinoTheme } from '@/components/theme-provider';
import { useLocale } from '@/components/locale-provider';

const TIME_SLOTS = ['09:00', '10:30', '14:00', '16:30', '19:00'];

export function SegmentedWheelPickerDemo({ instanceId = 'wheel' }: { instanceId?: string }) {
  const { springTransition } = useKinoTheme();
  const { locale } = useLocale();
  const [activeSlot, setActiveSlot] = React.useState('14:00');

  return (
    <div className="flex w-full max-w-[290px] flex-col gap-3 rounded-[var(--radius)] border border-border bg-surface p-3.5">
      <div className="flex items-center justify-between text-xs">
        <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
          <Clock className="h-3.5 w-3.5 text-primary" />
          {locale === 'en' ? 'Choose a time slot' : 'Chọn khung giờ hẹn'}
        </span>
        <span className="font-mono font-semibold tabular-nums text-primary">
          {activeSlot}
        </span>
      </div>

      <div
        role="radiogroup"
        aria-label={locale === 'en' ? 'Appointment time slot' : 'Khung giờ hẹn'}
        className="flex items-center gap-1 overflow-x-auto rounded-xl bg-surface-muted p-1"
      >
        {TIME_SLOTS.map((slot) => {
          const isSelected = slot === activeSlot;
          return (
            <button
              key={slot}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => setActiveSlot(slot)}
              className="relative z-10 min-h-[40px] flex-1 px-2 font-mono text-xs font-medium tabular-nums whitespace-nowrap"
            >
              {isSelected && (
                <motion.span
                  layoutId={`wheel-slot-${instanceId}`}
                  transition={springTransition}
                  className="absolute inset-0 -z-10 rounded-lg border border-border/70 bg-surface shadow-2xs"
                />
              )}
              <span className={isSelected ? 'text-foreground' : 'text-muted-foreground'}>
                {slot}
              </span>
            </button>
          );
        })}
      </div>

      <p className="text-[11px] text-muted-foreground">
        {locale === 'en' ? (
          <>
            Slot <strong className="font-medium text-foreground">{activeSlot}</strong> is ready for instant mobile confirmation.
          </>
        ) : (
          <>
            Khung giờ <strong className="font-medium text-foreground">{activeSlot}</strong> sẵn sàng xác nhận tức thì trên di động.
          </>
        )}
      </p>
    </div>
  );
}
