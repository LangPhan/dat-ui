import Link from 'next/link';
import './globals.css';
import { viMessages } from '@/lib/messages/vi';

export default function RootNotFound() {
  return (
    <html lang="vi">
      <body className="min-h-screen bg-background text-foreground antialiased selection:bg-accent-soft selection:text-accent-foreground">
        <main className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center px-6 text-center">
          <p className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-primary">
            {viMessages.notFound.badge}
          </p>
          <h1 className="mt-4 font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
            {viMessages.notFound.title}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            {viMessages.notFound.description}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/vi"
              className="inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius)] bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Tiếng Việt (/vi)
            </Link>
            <Link
              href="/en"
              className="inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius)] border border-border bg-surface px-5 text-sm font-medium text-foreground transition-colors hover:bg-surface-muted"
            >
              English (/en)
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
