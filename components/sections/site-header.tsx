'use client';

import * as React from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { ThemePullCord } from '@/components/sections/theme-pull-cord';
import { FurLogo } from '@/components/sections/fur-logo';

const NAV_LINKS = [
  { href: '#components', label: 'Components' },
  { href: '#themes', label: 'Preset màu' },
  { href: '#install', label: 'Hướng dẫn' },
  { href: '#faq', label: 'Hỏi đáp' },
];

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <>
      <header className="sticky top-0 z-40 h-14 border-b border-border bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-8 px-4 sm:px-6">
          {/* Zone 1: Interactive Feral Fur Text Logo synchronized with active color preset */}
          <a
            href="#top"
            aria-label="DAT UI"
            className="inline-flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring rounded-md"
          >
            <FurLogo size="header" />
          </a>

          {/* Zone 2: 4 clean single-line navigation links */}
          <nav
            aria-label="Điều hướng chính"
            className="hidden items-center gap-7 text-sm font-medium text-muted-foreground md:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-foreground whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary action (plus mobile menu toggle on small screens) */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="#components"
              className="hidden min-h-[38px] items-center justify-center rounded-[var(--radius)] bg-primary px-4 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90 whitespace-nowrap shrink-0 md:inline-flex"
            >
              Khám phá ngay
            </a>
            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="flex h-11 w-11 items-center justify-center rounded-[var(--radius)] text-foreground hover:bg-surface-muted md:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Smooth Scroll Progress Bar anchored at bottom edge of header */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] overflow-hidden bg-border/35"
        >
          <motion.div
            data-testid="header-scroll-progress"
            style={{ scaleX }}
            className="h-full w-full origin-left bg-primary"
          />
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              aria-label="Menu di động"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="border-b border-border bg-surface px-4 py-3 shadow-lg md:hidden"
            >
              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex min-h-[44px] items-center rounded-[var(--radius)] px-3 text-sm font-medium text-foreground hover:bg-surface-muted"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="#components"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-2 flex min-h-[44px] items-center justify-center rounded-[var(--radius)] bg-primary px-4 text-sm font-medium text-primary-foreground"
                >
                  Khám phá ngay
                </a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* Physics-driven PullCord light/dark switch hanging below header */}
      <ThemePullCord />
    </>
  );
}
