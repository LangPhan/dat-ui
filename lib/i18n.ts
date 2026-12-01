export const LOCALES = ['vi', 'en'] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'vi';

export function isValidLocale(value: string): value is Locale {
  return LOCALES.includes(value as Locale);
}

export function resolveLocale(value: string | null | undefined): Locale {
  if (typeof value === 'string') {
    const normalized = value.trim().toLowerCase();
    if (isValidLocale(normalized)) {
      return normalized;
    }
  }
  return DEFAULT_LOCALE;
}

export function getAlternateLocale(locale: Locale): Locale {
  return locale === 'vi' ? 'en' : 'vi';
}

export function buildLocalePath(
  locale: Locale,
  pathname = '/',
  hash = ''
): string {
  const cleanPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const stripped = cleanPath.replace(/^\/(vi|en)(?=\/|$)/, '') || '/';
  const basePath = stripped === '/' ? `/${locale}` : `/${locale}${stripped}`;
  if (!hash) return basePath;
  const cleanHash = hash.startsWith('#') ? hash : `#${hash}`;
  return `${basePath}${cleanHash}`;
}

export function getNumberLocale(locale: Locale): 'vi-VN' | 'en-US' {
  return locale === 'en' ? 'en-US' : 'vi-VN';
}
