'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Check,
  Copy,
  Home,
  Layers,
  Palette,
  Terminal,
} from 'lucide-react';
import { useKinoTheme } from '@/components/theme-provider';
import { useLocale } from '@/components/locale-provider';
import { REGISTRY_COMPONENTS, buildCliCommand } from '@/lib/registry-data';
import { FurLogo } from '@/components/sections/fur-logo';

export function BottomCtaFooter() {
  const { springTransition } = useKinoTheme();
  const { locale, messages } = useLocale();
  const [copied, setCopied] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState('top');

  const registryCmd = buildCliCommand('npm', '', 'registry', 'https://dat-ui.vercel.app');
  const registryHref = locale === 'en' ? '/r/registry.json?lang=en' : '/r/registry.json';

  const mobileTabs = React.useMemo(
    () => [
      { id: 'top', href: '#top', label: messages.footer.mobileTabs.top, icon: Home },
      {
        id: 'components',
        href: '#components',
        label: messages.footer.mobileTabs.components,
        icon: Layers,
      },
      { id: 'themes', href: '#themes', label: messages.footer.mobileTabs.themes, icon: Palette },
      { id: 'install', href: '#install', label: messages.footer.mobileTabs.install, icon: Terminal },
    ],
    [messages]
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(registryCmd);
    } catch {
      // Clipboard fallback
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <>
      {/* Conversion CTA Section */}
      <section className="border-b border-border bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <p className="text-xs font-medium text-muted-foreground">
            {messages.footer.eyebrowLeft} <span aria-hidden="true">·</span>{' '}
            {REGISTRY_COMPONENTS.length}
            {messages.footer.eyebrowMidSuffix}{' '}
            <span aria-hidden="true">·</span> {messages.footer.eyebrowRight}
          </p>
          <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-foreground sm:text-5xl text-balance">
            {messages.footer.ctaHeading}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {messages.footer.ctaDescription}
          </p>

          <div className="mx-auto mt-8 flex max-w-2xl items-center justify-between gap-2 rounded-[var(--radius)] border border-border bg-background p-2 pl-4">
            <span className="overflow-x-auto font-mono text-xs text-foreground whitespace-nowrap">
              <span className="mr-2 text-primary">$</span>
              {registryCmd}
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-lg bg-primary px-3.5 text-xs font-medium text-primary-foreground whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" /> {messages.footer.copied}
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" /> {messages.footer.copyCommand}
                </>
              )}
            </button>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#components"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[var(--radius)] bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 whitespace-nowrap"
            >
              {messages.footer.exploreComponents}
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={registryHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[var(--radius)] border border-border bg-background px-5 text-sm font-medium text-foreground hover:bg-surface-muted whitespace-nowrap"
            >
              {messages.footer.viewRegistryJson}
            </a>
          </div>
        </div>
      </section>

      {/* Quiet Editorial Footer */}
      <footer className="bg-background py-12 pb-24 md:pb-12">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 px-4 sm:flex-row sm:items-center sm:px-6">
          <div>
            <a
              href="#top"
              aria-label="DAT UI"
              className="inline-flex items-center"
            >
              <FurLogo size="footer" />
            </a>
            <p className="mt-1 text-xs text-muted-foreground">
              {messages.footer.footerTagline}
            </p>
          </div>

          <nav aria-label={messages.footer.footerNavAria} className="flex flex-wrap items-center gap-6 text-xs text-muted-foreground">
            <a href="#components" className="hover:text-foreground">
              {messages.footer.navComponents}
            </a>
            <a href="#themes" className="hover:text-foreground">
              {messages.footer.navThemes}
            </a>
            <a href="#install" className="hover:text-foreground">
              {messages.footer.navInstall}
            </a>
            <a href={registryHref} target="_blank" rel="noreferrer" className="hover:text-foreground">
              {messages.footer.navRegistryApi}
            </a>
          </nav>
        </div>
      </footer>

      {/* Mobile-First Thumb-Zone Bottom Tab Bar (56px height, keeping total sticky <= 15% of 844px viewport) */}
      <nav
        aria-label={messages.footer.mobileNavAria}
        className="fixed inset-x-0 bottom-0 z-40 h-14 border-t border-border bg-surface/92 backdrop-blur-md md:hidden"
      >
        <div className="grid h-full grid-cols-4 items-center px-1">
          {mobileTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <a
                key={tab.id}
                href={tab.href}
                onClick={() => setActiveTab(tab.id)}
                className="relative flex h-full min-h-[44px] flex-col items-center justify-center gap-0.5 text-[11px] font-medium"
              >
                {isActive && (
                  <motion.span
                    layoutId="mobile-tab-indicator"
                    transition={springTransition}
                    className="absolute top-0 h-0.5 w-8 rounded-full bg-primary"
                  />
                )}
                <Icon
                  className={`h-4 w-4 ${isActive ? 'text-primary' : 'text-muted-foreground'}`}
                />
                <span className={isActive ? 'text-primary' : 'text-muted-foreground'}>
                  {tab.label}
                </span>
              </a>
            );
          })}
        </div>
      </nav>
    </>
  );
}
