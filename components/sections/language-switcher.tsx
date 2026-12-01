'use client';

import Link from 'next/link';
import { LOCALES, type Locale } from '@/lib/i18n';
import { useLocale } from '@/components/locale-provider';

export function LanguageSwitcher() {
  const { locale, messages } = useLocale();

  const getLocaleLabel = (loc: Locale) =>
    loc === 'vi' ? messages.header.viLabel : messages.header.enLabel;

  return (
    <div
      data-testid="locale-switcher"
      role="group"
      aria-label={messages.header.languageSwitcherAria}
      className="inline-flex items-center gap-0.5 rounded-[var(--radius)] border border-border bg-surface-muted p-0.5 shrink-0"
    >
      {LOCALES.map((loc) => {
        const active = locale === loc;
        return (
          <Link
            key={loc}
            href={`/${loc}`}
            hrefLang={loc}
            aria-label={getLocaleLabel(loc)}
            aria-current={active ? 'page' : undefined}
            className={
              active
                ? 'inline-flex min-h-[30px] items-center justify-center rounded-[calc(var(--radius)-4px)] bg-surface px-2.5 text-xs font-semibold text-foreground shadow-2xs whitespace-nowrap'
                : 'inline-flex min-h-[30px] items-center justify-center rounded-[calc(var(--radius)-4px)] px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground whitespace-nowrap'
            }
          >
            {loc.toUpperCase()}
          </Link>
        );
      })}
    </div>
  );
}
