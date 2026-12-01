'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { CreditCard } from 'lucide-react';
import { useKinoTheme } from '@/components/theme-provider';
import { useLocale } from '@/components/locale-provider';

const WALLET_CARDS_VI = [
  {
    id: 'studio',
    name: 'Thẻ Studio Pro',
    balance: '24.800.000 ₫',
    digits: '•• 4821',
    variant: 'primary',
  },
  {
    id: 'design',
    name: 'Ngân sách Thiết kế',
    balance: '12.450.000 ₫',
    digits: '•• 9014',
    variant: 'contrast',
  },
  {
    id: 'reserve',
    name: 'Quỹ Dự phòng',
    balance: '8.900.000 ₫',
    digits: '•• 3307',
    variant: 'surface',
  },
] as const;

const WALLET_CARDS_EN = [
  {
    id: 'studio',
    name: 'Studio Pro Card',
    balance: '$24,800',
    digits: '•• 4821',
    variant: 'primary',
  },
  {
    id: 'design',
    name: 'Design Budget',
    balance: '$12,450',
    digits: '•• 9014',
    variant: 'contrast',
  },
  {
    id: 'reserve',
    name: 'Reserve Fund',
    balance: '$8,900',
    digits: '•• 3307',
    variant: 'surface',
  },
] as const;

export function WalletStackDemo() {
  const { springTransition } = useKinoTheme();
  const { locale } = useLocale();
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const cards = locale === 'en' ? WALLET_CARDS_EN : WALLET_CARDS_VI;

  return (
    <div className="relative mx-auto h-44 w-full max-w-[264px]">
      {cards.map((card, idx) => {
        const isSelected = selectedIndex === idx;
        const toneClass =
          card.variant === 'primary'
            ? 'bg-primary text-primary-foreground border-transparent'
            : card.variant === 'contrast'
              ? 'bg-foreground text-background border-transparent'
              : 'bg-surface text-foreground border-border';

        const restOrder = idx < selectedIndex ? idx : idx - 1;
        const targetY = isSelected ? 0 : 54 + restOrder * 36;

        return (
          <motion.button
            key={card.id}
            type="button"
            aria-label={locale === 'en' ? `Select ${card.name}` : `Chọn ${card.name}`}
            aria-pressed={isSelected}
            onClick={() => setSelectedIndex(idx)}
            animate={{
              y: targetY,
              scale: isSelected ? 1 : 0.95 - restOrder * 0.02,
              zIndex: isSelected ? 20 : 10 + restOrder,
            }}
            transition={springTransition}
            className={`absolute inset-x-0 top-0 flex h-28 w-full flex-col justify-between rounded-[var(--radius)] border p-4 text-left shadow-sm ${toneClass}`}
          >
            <div className="flex items-center justify-between text-xs opacity-85">
              <span className="font-medium">{card.name}</span>
              <CreditCard className="h-4 w-4" />
            </div>
            <div className="flex items-end justify-between">
              <span className="font-mono text-sm font-semibold tabular-nums">
                {card.balance}
              </span>
              <span className="font-mono text-xs opacity-75">{card.digits}</span>
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}
