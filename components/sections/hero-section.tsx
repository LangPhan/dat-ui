'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  Check,
  Copy,
  Moon,
  Palette,
  Sun,
  Terminal,
} from 'lucide-react';
import { useKinoTheme } from '@/components/theme-provider';
import { useLocale } from '@/components/locale-provider';
import { THEME_PRESETS, getThemePresetLabel } from '@/lib/themes';
import {
  REGISTRY_COMPONENTS,
  buildCliCommand,
  type PackageManager,
} from '@/lib/registry-data';

const PACKAGE_MANAGERS: PackageManager[] = ['npm', 'pnpm', 'yarn', 'bun'];

function FlankingPreviewWall({ side }: { side: 'left' | 'right' }) {
  const { messages } = useLocale();
  const maskClass =
    side === 'left'
      ? '[mask-image:linear-gradient(to_right,black_38%,transparent_98%)]'
      : '[mask-image:linear-gradient(to_left,black_38%,transparent_98%)]';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none hidden w-64 shrink-0 flex-col gap-4 select-none opacity-80 xl:flex ${maskClass}`}
    >
      {side === 'left' ? (
        <>
          <div className="rounded-2xl border border-border bg-surface p-4 shadow-xs">
            <div className="mb-3 flex items-center justify-between text-[11px] text-muted-foreground">
              <span>Swipe Stack</span>
              <span className="font-mono text-primary">60 FPS</span>
            </div>
            <div className="space-y-2">
              <div className="h-14 rounded-xl bg-accent-soft/80 p-3">
                <div className="h-2 w-16 rounded bg-primary/50" />
                <div className="mt-2 h-2 w-28 rounded bg-foreground/15" />
              </div>
              <div className="mx-2 h-3 rounded-b-lg border border-t-0 border-border bg-surface-muted" />
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-4 shadow-xs">
            <div className="mb-3 text-[11px] text-muted-foreground">
              Morphing Tabs
            </div>
            <div className="grid grid-cols-3 gap-1 rounded-lg bg-surface-muted p-1">
              <div className="h-6 rounded-md bg-surface shadow-2xs" />
              <div className="h-6 rounded-md" />
              <div className="h-6 rounded-md" />
            </div>
            <div className="mt-3 space-y-1.5">
              <div className="h-2 w-full rounded bg-surface-muted" />
              <div className="h-2 w-3/4 rounded bg-surface-muted" />
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-4 shadow-xs">
            <div className="mb-2 text-[11px] text-muted-foreground">
              Color Presets
            </div>
            <div className="flex items-center gap-2">
              {THEME_PRESETS.slice(0, 5).map((preset) => (
                <span
                  key={preset.id}
                  className="h-5 w-5 rounded-full border border-border/60"
                  style={{ backgroundColor: preset.swatch }}
                />
              ))}
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="rounded-2xl border border-border bg-surface p-4 shadow-xs">
            <div className="mb-3 flex items-center justify-between text-[11px] text-muted-foreground">
              <span>Wallet Stack</span>
              <span className="font-mono tabular-nums">•• 4821</span>
            </div>
            <div className="h-16 rounded-xl bg-primary p-3 text-primary-foreground">
              <div className="h-2 w-14 rounded bg-primary-foreground/50" />
              <div className="mt-4 font-mono text-xs font-semibold tabular-nums">
                {messages.hero.flankingWalletBalance}
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-4 shadow-xs">
            <div className="mb-2 text-[11px] text-muted-foreground">
              Bottom Sheet · 44px Touch
            </div>
            <div className="mx-auto mb-3 h-1 w-8 rounded-full bg-border" />
            <div className="space-y-2">
              <div className="h-8 rounded-lg bg-surface-muted" />
              <div className="h-8 rounded-lg bg-primary/15" />
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-4 shadow-xs">
            <div className="mb-2 text-[11px] text-muted-foreground">
              Number Ticker
            </div>
            <div className="font-mono text-xl font-semibold tabular-nums text-foreground">
              {messages.hero.flankingTickerValue}
            </div>
            <div className="mt-2 h-1.5 w-24 rounded-full bg-primary/30" />
          </div>
        </>
      )}
    </div>
  );
}

export function HeroSection() {
  const { hydrated, presetId, setPresetId, colorMode, toggleColorMode, springTransition } =
    useKinoTheme();
  const { locale, messages } = useLocale();
  const [wordIndex, setWordIndex] = React.useState(0);
  const [slugIndex, setSlugIndex] = React.useState(0);
  const [pm, setPm] = React.useState<PackageManager>('npm');
  const [copied, setCopied] = React.useState(false);

  const heroWords = messages.hero.headlineRotatingWords;
  const longestHeroWord = React.useMemo(
    () =>
      heroWords.reduce(
        (longest, current) =>
          current.length > longest.length ? current : longest,
        heroWords[0]
      ),
    [heroWords]
  );

  React.useEffect(() => {
    const timer = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % heroWords.length);
      setSlugIndex((prev) => (prev + 1) % REGISTRY_COMPONENTS.length);
    }, 3400);
    return () => clearInterval(timer);
  }, [heroWords.length]);

  const activeSlug = REGISTRY_COMPONENTS[slugIndex].slug;
  const cliCommand = buildCliCommand(pm, activeSlug, 'add');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(cliCommand);
    } catch {
      // Fallback still confirms click feedback cleanly
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-border bg-background py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-8 px-4 sm:px-6">
        <FlankingPreviewWall side="left" />

        {/* Center Editorial Column */}
        <div className="mx-auto flex w-full min-w-0 max-w-2xl flex-1 flex-col items-center text-center">
          <p className="max-w-full text-xs font-medium tracking-normal text-muted-foreground sm:text-sm">
            {messages.hero.eyebrow}
          </p>

          <h1
            data-testid="hero-headline"
            className="mt-4 flex w-full max-w-2xl flex-col items-center font-serif text-[1.75rem] font-medium leading-[1.15] tracking-tight text-foreground sm:mt-5 sm:text-5xl lg:text-[3.35rem]"
          >
            <span className="block whitespace-nowrap">
              {messages.hero.headlineLine1}
            </span>
            <span className="mt-1.5 flex items-center justify-center gap-2 whitespace-nowrap sm:mt-2 sm:gap-3">
              <span
                data-testid="hero-rotating-word-slot"
                className="relative inline-grid grid-cols-1 grid-rows-1 items-center justify-items-center overflow-hidden rounded-xl border border-primary/20 bg-primary/8 px-3 py-0.5 text-primary sm:px-4"
              >
                {/* Invisible longest-word sizer locks both width and height permanently */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none invisible col-start-1 row-start-1 select-none whitespace-nowrap"
                >
                  {longestHeroWord}
                </span>
                <AnimatePresence initial={false}>
                  <motion.span
                    key={heroWords[wordIndex]}
                    initial={{ opacity: 0, y: '80%' }}
                    animate={{ opacity: 1, y: '0%' }}
                    exit={{ opacity: 0, y: '-80%' }}
                    transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                    className="col-start-1 row-start-1 inline-block whitespace-nowrap"
                  >
                    {heroWords[wordIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>
              <span className="whitespace-nowrap">
                {messages.hero.headlineSuffix}
              </span>
            </span>
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:mt-5 sm:text-base">
            {messages.hero.descriptionBeforeShadcn}
            <strong className="font-medium text-foreground">
              shadcn CLI Registry
            </strong>
            {messages.hero.descriptionBetween}
            <strong className="font-medium text-foreground">Motion</strong>
            {messages.hero.descriptionAfterMotion}
          </p>

          {/* Interactive CLI Command Box */}
          <div className="mt-7 w-full min-w-0 max-w-xl overflow-hidden rounded-[var(--radius)] border border-border bg-surface p-2 shadow-xs sm:mt-8">
            <div className="flex items-center justify-between gap-2 border-b border-border/70 px-1.5 pb-2">
              <div
                className="flex items-center gap-1"
                role="tablist"
                aria-label={messages.hero.packageManagerAria}
              >
                {PACKAGE_MANAGERS.map((manager) => (
                  <button
                    key={manager}
                    type="button"
                    role="tab"
                    aria-selected={pm === manager}
                    onClick={() => setPm(manager)}
                    className={
                      pm === manager
                        ? 'rounded-md bg-accent-soft px-2 py-1 text-xs font-medium text-accent-foreground whitespace-nowrap sm:px-2.5'
                        : 'rounded-md px-2 py-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground whitespace-nowrap sm:px-2.5'
                    }
                  >
                    {manager}
                  </button>
                ))}
              </div>
              <span className="truncate font-mono text-[11px] text-muted-foreground">
                /r/{activeSlug}.json
              </span>
            </div>

            <div className="flex min-w-0 items-center justify-between gap-2 px-1.5 pt-2">
              <div className="flex min-w-0 flex-1 items-center gap-2 overflow-x-auto font-mono text-xs text-foreground sm:text-[13px]">
                <Terminal className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                <span className="whitespace-nowrap">{cliCommand}</span>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                aria-label={messages.hero.copyCliAria}
                className="flex h-10 shrink-0 items-center gap-1.5 rounded-lg border border-border bg-background px-3 text-xs font-medium text-foreground transition-colors hover:bg-surface-muted whitespace-nowrap"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-primary" />
                    {messages.hero.copied}
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    {messages.hero.copy}
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Primary & Secondary CTAs */}
          <div className="mt-6 flex w-full flex-col items-stretch justify-center gap-2.5 sm:w-auto sm:flex-row sm:items-center sm:gap-3">
            <a
              href="#components"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[var(--radius)] bg-primary px-5 text-sm font-medium text-primary-foreground shadow-xs transition-opacity hover:opacity-90 whitespace-nowrap shrink-0"
            >
              {messages.hero.primaryCta}
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#themes"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[var(--radius)] border border-border bg-surface px-5 text-sm font-medium text-foreground transition-colors hover:bg-surface-muted whitespace-nowrap shrink-0"
            >
              <Palette className="h-4 w-4 text-primary" />
              {messages.hero.secondaryCta}
            </a>
          </div>

          {/* Quick Live Theme Preset & Dark Mode Toolbar */}
          <div
            aria-label={messages.hero.quickToolbarAria}
            className="mt-7 flex w-full max-w-xl flex-wrap items-center justify-center gap-2.5 rounded-2xl border border-border bg-surface px-3 py-2.5 sm:mt-8 sm:w-auto sm:gap-3 sm:px-4"
          >
            <span className="text-xs font-medium text-muted-foreground">
              {messages.hero.quickPresetLabel}
            </span>
            <div className="flex items-center gap-1">
              {THEME_PRESETS.map((preset) => {
                const isSelected = hydrated && preset.id === presetId;
                const presetLabel = getThemePresetLabel(preset, locale);
                return (
                  <motion.button
                    key={preset.id}
                    type="button"
                    onClick={() => setPresetId(preset.id)}
                    aria-label={`${messages.hero.selectPresetAriaPrefix} ${presetLabel}`}
                    aria-pressed={isSelected}
                    whileTap={{ scale: 0.9 }}
                    transition={springTransition}
                    className="relative flex h-9 w-9 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    <span
                      className="h-5 w-5 rounded-full border border-black/10 dark:border-white/20"
                      style={{ backgroundColor: preset.swatch }}
                    />
                    {isSelected && (
                      <motion.span
                        layoutId="hero-preset-ring"
                        transition={springTransition}
                        className="absolute inset-0.5 rounded-full border-2 border-foreground"
                      />
                    )}
                  </motion.button>
                );
              })}
            </div>

            <span aria-hidden="true" className="hidden h-4 w-px bg-border sm:inline-block" />

            <button
              type="button"
              onClick={toggleColorMode}
              aria-label={
                colorMode === 'dark'
                  ? messages.hero.switchToLightAria
                  : messages.hero.switchToDarkAria
              }
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-surface-muted px-3 text-xs font-medium text-foreground transition-colors hover:bg-border/60 whitespace-nowrap"
            >
              <span className="hidden items-center gap-1.5 dark:inline-flex">
                <Sun className="h-3.5 w-3.5 text-primary" />
                {messages.hero.lightModeLabel}
              </span>
              <span className="inline-flex items-center gap-1.5 dark:hidden">
                <Moon className="h-3.5 w-3.5 text-primary" />
                {messages.hero.darkModeLabel}
              </span>
            </button>
          </div>

          {/* Ecosystem strip */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
            <span>Next.js 15</span>
            <span aria-hidden="true">·</span>
            <span>React 19</span>
            <span aria-hidden="true">·</span>
            <span>Tailwind CSS v4</span>
            <span aria-hidden="true">·</span>
            <span>Motion Springs</span>
            <span aria-hidden="true">·</span>
            <span>shadcn CLI Registry</span>
          </div>
        </div>

        <FlankingPreviewWall side="right" />
      </div>
    </section>
  );
}
