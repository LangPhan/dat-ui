import type { Metadata } from 'next';
import { Fraunces, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const fraunces = Fraunces({
  subsets: ['latin', 'vietnamese'],
  variable: '--font-fraunces',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin', 'vietnamese'],
  variable: '--font-plus-jakarta',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin', 'vietnamese'],
  variable: '--font-jetbrains-mono',
  weight: ['400', '500', '600'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'DAT UI — Bộ Component Động Chuẩn shadcn/ui Registry',
  description:
    'Bộ component động chuẩn shadcn/ui Registry tích hợp Motion, bộ preset màu tuyển chọn và tối ưu trải nghiệm di động.',
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
  openGraph: {
    title: 'DAT UI — Bộ Component Động Chuẩn shadcn/ui Registry',
    description:
      'Bộ component động chuẩn shadcn/ui Registry tích hợp Motion, bộ preset màu tuyển chọn và tối ưu trải nghiệm di động.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DAT UI — Bộ Component Động Chuẩn shadcn/ui Registry',
    description:
      'Bộ component động chuẩn shadcn/ui Registry tích hợp Motion, bộ preset màu tuyển chọn và tối ưu trải nghiệm di động.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="vi"
      className={`${fraunces.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-background text-foreground antialiased selection:bg-accent-soft selection:text-accent-foreground">
        {children}
      </body>
    </html>
  );
}
