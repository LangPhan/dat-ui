'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { useLocale } from '@/components/locale-provider';

export default function LocaleNotFound() {
  const { locale, messages } = useLocale();

  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center px-6 text-center">
      <p className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-primary">
        {messages.notFound.badge}
      </p>
      <h1 className="mt-4 font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
        {messages.notFound.title}
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        {messages.notFound.description}
      </p>
      <Link
        href={`/${locale}`}
        className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-[var(--radius)] bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
      >
        <ArrowLeft className="h-4 w-4" />
        {messages.notFound.backHome}
      </Link>
    </main>
  );
}
