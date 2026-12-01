import type { Locale } from '@/lib/i18n';
import { viMessages, type SiteMessages } from './vi';
import { enMessages } from './en';

export type { SiteMessages, FaqGroup, FaqGroupId, FaqItem } from './vi';

export const MESSAGES: Record<Locale, SiteMessages> = {
  vi: viMessages,
  en: enMessages,
};

export function getMessages(locale: Locale): SiteMessages {
  return MESSAGES[locale] ?? viMessages;
}
