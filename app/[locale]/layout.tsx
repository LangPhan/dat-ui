import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LOCALES, isValidLocale } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';
import { LocaleProvider } from '@/components/locale-provider';

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    return {};
  }

  const messages = getMessages(locale);
  const { title, description, ogLocale } = messages.metadata;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://dat-ui.vercel.app';

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    icons: {
      icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
      shortcut: '/favicon.svg',
      apple: '/favicon.svg',
    },
    alternates: {
      canonical: `/${locale}`,
      languages: {
        vi: '/vi',
        en: '/en',
        'x-default': '/vi',
      },
    },
    openGraph: {
      title,
      description,
      type: 'website',
      locale: ogLocale,
      alternateLocale: locale === 'en' ? ['vi_VN'] : ['en_US'],
      url: `/${locale}`,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  return <LocaleProvider locale={locale}>{children}</LocaleProvider>;
}
