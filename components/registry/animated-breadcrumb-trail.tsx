'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import { useKinoTheme } from '@/components/theme-provider';
import { useLocale } from '@/components/locale-provider';

const CRUMBS_VI = [
  { id: 'root', label: 'DAT UI', desc: 'Thư viện gốc @dat-ui' },
  { id: 'cat', label: 'Điều hướng', desc: 'Nhóm component điều hướng' },
  { id: 'item', label: 'Breadcrumb', desc: 'Đường dẫn trượt nền layoutId' },
];

const CRUMBS_EN = [
  { id: 'root', label: 'DAT UI', desc: 'Root registry @dat-ui' },
  { id: 'cat', label: 'Navigation', desc: 'Navigation component group' },
  { id: 'item', label: 'Breadcrumb', desc: 'Shared-layout sliding breadcrumb' },
];

export function AnimatedBreadcrumbTrailDemo({ instanceId = 'crumb' }: { instanceId?: string }) {
  const { springTransition } = useKinoTheme();
  const { locale } = useLocale();
  const [activeId, setActiveId] = React.useState('item');

  const crumbs = locale === 'en' ? CRUMBS_EN : CRUMBS_VI;
  const current = crumbs.find((c) => c.id === activeId) ?? crumbs[2];

  return (
    <div className="flex w-full max-w-[290px] flex-col gap-3 rounded-[var(--radius)] border border-border bg-surface p-3.5">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1 overflow-x-auto">
        {crumbs.map((crumb, idx) => {
          const isSelected = crumb.id === activeId;
          return (
            <React.Fragment key={crumb.id}>
              {idx > 0 && (
                <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
              )}
              <button
                type="button"
                onClick={() => setActiveId(crumb.id)}
                className="relative z-10 min-h-[34px] rounded-lg px-2.5 text-xs font-medium whitespace-nowrap"
              >
                {isSelected && (
                  <motion.span
                    layoutId={`crumb-pill-${instanceId}`}
                    transition={springTransition}
                    className="absolute inset-0 -z-10 rounded-lg bg-accent-soft"
                  />
                )}
                <span
                  className={
                    isSelected ? 'text-accent-foreground font-semibold' : 'text-muted-foreground'
                  }
                >
                  {crumb.label}
                </span>
              </button>
            </React.Fragment>
          );
        })}
      </nav>

      <div className="rounded-lg bg-surface-muted px-3 py-2 text-xs text-muted-foreground">
        {locale === 'en' ? 'Viewing:' : 'Đang xem:'}{' '}
        <strong className="font-medium text-foreground">{current.desc}</strong>
      </div>
    </div>
  );
}
