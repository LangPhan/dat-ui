'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { Check, Copy, Moon, Sun } from 'lucide-react';
import { useKinoTheme } from '@/components/theme-provider';
import { useLocale } from '@/components/locale-provider';
import {
  MOTION_PROFILES,
  RADIUS_OPTIONS,
  THEME_PRESETS,
  buildThemeRegistryJson,
  generateGlobalsCss,
  getContrastRatio,
  getMotionProfileLabel,
  getRadiusOptionLabel,
  getThemePresetLabel,
  type MotionProfileId,
} from '@/lib/themes';

export function ThemeStudio() {
  const {
    hydrated,
    preset,
    presetId,
    setPresetId,
    colorMode,
    setColorMode,
    radius,
    setRadius,
    motionProfileId,
    setMotionProfileId,
    springTransition,
  } = useKinoTheme();
  const { locale, messages } = useLocale();

  const [exportTab, setExportTab] = React.useState<'css' | 'themeJson' | 'config'>('css');
  const [copied, setCopied] = React.useState(false);
  const [demoNotificationOn, setDemoNotificationOn] = React.useState(true);

  const generatedCss = React.useMemo(
    () => generateGlobalsCss(preset, radius, locale),
    [preset, radius, locale]
  );

  const themeRegistryJson = React.useMemo(
    () => JSON.stringify(buildThemeRegistryJson(preset, radius, locale), null, 2),
    [preset, radius, locale]
  );

  const activePresetLabel = getThemePresetLabel(preset, locale);

  const activeTokens = colorMode === 'dark' ? preset.dark : preset.light;
  const primaryContrast = React.useMemo(
    () => getContrastRatio(activeTokens.primary, activeTokens.primaryForeground),
    [activeTokens.primary, activeTokens.primaryForeground]
  );

  const registryConfig = `{
  "registries": {
    "@dat-ui": "https://dat-ui.vercel.app/r/{name}.json",
    "@avara-ui": "https://avaraui.com/r/{name}.json"
  }
}`;

  const activeSnippet =
    exportTab === 'css'
      ? generatedCss
      : exportTab === 'themeJson'
        ? themeRegistryJson
        : registryConfig;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeSnippet);
    } catch {
      // Fallback still gives confirmation
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <section id="themes" className="border-b border-border bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-primary">
            {messages.themeStudio.eyebrow}
          </p>
          <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl text-balance">
            {messages.themeStudio.heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {messages.themeStudio.descriptionBeforeCode1}
            <code className="font-mono text-xs text-foreground">app/globals.css</code>
            {messages.themeStudio.descriptionBetweenCodes}
            <code className="font-mono text-xs text-foreground">
              /r/theme-{preset.id}.json{locale === 'en' ? '?lang=en' : ''}
            </code>
            {messages.themeStudio.descriptionAfterCode2}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Controls */}
          <div className="space-y-6 rounded-2xl border border-border bg-surface p-6 lg:col-span-6">
            {/* Color Mode */}
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="text-sm font-semibold text-foreground">
                  {messages.themeStudio.displayModeTitle}
                </h3>
                <p className="text-xs text-muted-foreground">
                  {messages.themeStudio.displayModeSubtitle}
                </p>
              </div>
              <div
                role="group"
                aria-label={messages.themeStudio.colorModeGroupAria}
                className="flex items-center gap-1 rounded-[var(--radius)] border border-border bg-background p-1"
              >
                <button
                  type="button"
                  onClick={() => setColorMode('light')}
                  aria-pressed={hydrated && colorMode === 'light'}
                  className={
                    hydrated && colorMode === 'light'
                      ? 'inline-flex min-h-[38px] items-center gap-1.5 rounded-[calc(var(--radius)-4px)] bg-surface px-3 text-xs font-medium text-foreground shadow-2xs whitespace-nowrap'
                      : 'inline-flex min-h-[38px] items-center gap-1.5 rounded-[calc(var(--radius)-4px)] px-3 text-xs font-medium text-muted-foreground hover:text-foreground whitespace-nowrap'
                  }
                >
                  <Sun className="h-3.5 w-3.5" />
                  {messages.themeStudio.light}
                </button>
                <button
                  type="button"
                  onClick={() => setColorMode('dark')}
                  aria-pressed={hydrated && colorMode === 'dark'}
                  className={
                    hydrated && colorMode === 'dark'
                      ? 'inline-flex min-h-[38px] items-center gap-1.5 rounded-[calc(var(--radius)-4px)] bg-surface px-3 text-xs font-medium text-foreground shadow-2xs whitespace-nowrap'
                      : 'inline-flex min-h-[38px] items-center gap-1.5 rounded-[calc(var(--radius)-4px)] px-3 text-xs font-medium text-muted-foreground hover:text-foreground whitespace-nowrap'
                  }
                >
                  <Moon className="h-3.5 w-3.5" />
                  {messages.themeStudio.dark}
                </button>
              </div>
            </div>

            {/* 6 Curated Color Presets */}
            <div>
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-foreground">
                  {messages.themeStudio.presetsHeading}
                </h3>
                <span className="text-xs text-muted-foreground">
                  {activePresetLabel}
                </span>
              </div>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {THEME_PRESETS.map((item) => {
                  const active = hydrated && item.id === presetId;
                  const itemLabel = getThemePresetLabel(item, locale);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setPresetId(item.id)}
                      aria-pressed={active}
                      className={
                        active
                          ? 'flex min-h-[60px] items-center gap-3 rounded-[var(--radius)] border border-primary bg-accent-soft/70 p-3 text-left transition-colors'
                          : 'flex min-h-[60px] items-center gap-3 rounded-[var(--radius)] border border-border bg-background p-3 text-left transition-colors hover:bg-surface-muted'
                      }
                    >
                      <span
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-black/10 dark:border-white/20"
                        style={{ backgroundColor: item.swatch }}
                      >
                        {active && <Check className="h-4 w-4 text-white" />}
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-xs font-semibold text-foreground">
                          {itemLabel}
                        </span>
                        <span className="block font-mono text-[11px] text-muted-foreground">
                          {item.name.split(' ')[0]} · {item.swatch}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Border Radius */}
            <div>
              <h3 className="mb-2.5 text-sm font-semibold text-foreground">
                {messages.themeStudio.radiusHeading}
              </h3>
              <div className="grid grid-cols-4 gap-2">
                {RADIUS_OPTIONS.map((opt) => {
                  const active = hydrated && radius === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setRadius(opt.value)}
                      aria-pressed={active}
                      className={
                        active
                          ? 'min-h-[44px] rounded-[var(--radius)] border border-primary bg-accent-soft px-2 text-xs font-medium text-accent-foreground whitespace-nowrap'
                          : 'min-h-[44px] rounded-[var(--radius)] border border-border bg-background px-2 text-xs font-medium text-muted-foreground hover:text-foreground whitespace-nowrap'
                      }
                    >
                      {getRadiusOptionLabel(opt, locale)}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Motion Physics */}
            <div>
              <h3 className="mb-2.5 text-sm font-semibold text-foreground">
                {messages.themeStudio.motionHeading}
              </h3>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {(Object.keys(MOTION_PROFILES) as MotionProfileId[]).map((id) => {
                  const active = hydrated && motionProfileId === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setMotionProfileId(id)}
                      aria-pressed={active}
                      className={
                        active
                          ? 'min-h-[44px] rounded-[var(--radius)] border border-primary bg-accent-soft px-2.5 text-xs font-medium text-accent-foreground whitespace-nowrap'
                          : 'min-h-[44px] rounded-[var(--radius)] border border-border bg-background px-2.5 text-xs font-medium text-muted-foreground hover:text-foreground whitespace-nowrap'
                      }
                    >
                      {getMotionProfileLabel(MOTION_PROFILES[id], locale)}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Live Preview + CSS Variable Export */}
          <div className="flex flex-col gap-5 lg:col-span-6">
            {/* Live Interactive Mobile Surface Preview */}
            <div className="rounded-2xl border border-border bg-surface p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs text-muted-foreground">
                    {messages.themeStudio.livePreviewPrefix} · {preset.name}
                  </p>
                  <h3 className="mt-0.5 text-base font-semibold text-foreground">
                    {messages.themeStudio.previewCardTitle}
                  </h3>
                </div>
                <span className="font-mono text-xs tabular-nums text-primary">
                  {messages.themeStudio.contrastPrefix}
                  {primaryContrast}
                  {messages.themeStudio.contrastSuffix}
                </span>
              </div>

              <div className="mt-4 flex flex-col gap-3 rounded-[var(--radius)] border border-border bg-background p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {messages.themeStudio.hapticTitle}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {messages.themeStudio.hapticDescPrefix}
                      {activePresetLabel}
                      {messages.themeStudio.hapticDescSuffix}
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={demoNotificationOn}
                    aria-label={messages.themeStudio.hapticSwitchAria}
                    onClick={() => setDemoNotificationOn((v) => !v)}
                    className={`relative flex h-8 w-14 shrink-0 items-center rounded-full p-1 transition-colors ${
                      demoNotificationOn ? 'bg-primary' : 'bg-border'
                    }`}
                  >
                    <motion.span
                      layout
                      transition={springTransition}
                      className={`h-6 w-6 rounded-full bg-white shadow-xs ${
                        demoNotificationOn ? 'ml-auto' : 'mr-auto'
                      }`}
                    />
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="inline-flex min-h-[38px] items-center rounded-[var(--radius)] bg-primary px-3.5 text-xs font-medium text-primary-foreground">
                    {messages.themeStudio.primaryActionBadge}
                  </span>
                  <span className="inline-flex min-h-[38px] items-center rounded-[var(--radius)] bg-accent-soft px-3.5 text-xs font-medium text-accent-foreground">
                    {messages.themeStudio.softAccentBadge}
                  </span>
                  <span className="inline-flex min-h-[38px] items-center rounded-[var(--radius)] border border-border bg-surface px-3.5 text-xs font-medium text-foreground">
                    {messages.themeStudio.thinBorderBadge}
                  </span>
                </div>
              </div>
            </div>

            {/* Exportable CSS / Theme Registry JSON / Config */}
            <div className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-border bg-surface">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-2.5">
                <div className="flex items-center gap-1 overflow-x-auto">
                  <button
                    type="button"
                    onClick={() => setExportTab('css')}
                    className={
                      exportTab === 'css'
                        ? 'rounded-lg bg-accent-soft px-3 py-1.5 text-xs font-medium text-accent-foreground whitespace-nowrap'
                        : 'rounded-lg px-3 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground whitespace-nowrap'
                    }
                  >
                    globals.css
                  </button>
                  <button
                    type="button"
                    onClick={() => setExportTab('themeJson')}
                    className={
                      exportTab === 'themeJson'
                        ? 'rounded-lg bg-accent-soft px-3 py-1.5 text-xs font-medium text-accent-foreground whitespace-nowrap'
                        : 'rounded-lg px-3 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground whitespace-nowrap'
                    }
                  >
                    theme.json
                  </button>
                  <button
                    type="button"
                    onClick={() => setExportTab('config')}
                    className={
                      exportTab === 'config'
                        ? 'rounded-lg bg-accent-soft px-3 py-1.5 text-xs font-medium text-accent-foreground whitespace-nowrap'
                        : 'rounded-lg px-3 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground whitespace-nowrap'
                    }
                  >
                    components.json
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-border bg-background px-3 text-xs font-medium text-foreground hover:bg-surface-muted whitespace-nowrap"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-primary" /> {messages.themeStudio.copiedCode}
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" /> {messages.themeStudio.copyCode}
                    </>
                  )}
                </button>
              </div>

              <pre className="max-h-[260px] flex-1 overflow-auto bg-background p-4 font-mono text-xs leading-relaxed text-foreground">
                <code>{activeSnippet}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
