'use client';

import * as React from 'react';
import { DEFAULT_LOCALE, getNumberLocale, type Locale } from '@/lib/i18n';
import { getMessages, type SiteMessages } from '@/lib/messages';

interface LocaleContextValue {
  locale: Locale;
  messages: SiteMessages;
  numberLocale: 'vi-VN' | 'en-US';
}

const DEFAULT_VALUE: LocaleContextValue = {
  locale: DEFAULT_LOCALE,
  messages: getMessages(DEFAULT_LOCALE),
  numberLocale: getNumberLocale(DEFAULT_LOCALE),
};

const LocaleContext = React.createContext<LocaleContextValue>(DEFAULT_VALUE);

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? React.useLayoutEffect : React.useEffect;

export function LocaleProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  useIsomorphicLayoutEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = locale;
    }
  }, [locale]);

  const value = React.useMemo<LocaleContextValue>(
    () => ({
      locale,
      messages: getMessages(locale),
      numberLocale: getNumberLocale(locale),
    }),
    [locale]
  );

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

export function useLocale(): LocaleContextValue {
  return React.useContext(LocaleContext);
}
