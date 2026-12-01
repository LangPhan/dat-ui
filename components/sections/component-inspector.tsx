'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Check,
  Code2,
  Copy,
  Eye,
  FileJson,
  Monitor,
  Smartphone,
  Terminal,
  X,
} from 'lucide-react';
import {
  buildCliCommand,
  buildRegistryItemJson,
  type PackageManager,
  type RegistryComponentItem,
} from '@/lib/registry-data';
import { useKinoTheme } from '@/components/theme-provider';
import { useLocale } from '@/components/locale-provider';
import { RegistryDemoRenderer } from '@/components/registry/demo-renderer';

type InspectorTab = 'preview' | 'code' | 'json';
const PACKAGE_MANAGERS: PackageManager[] = ['npm', 'pnpm', 'yarn', 'bun'];

export function ComponentInspector({
  item,
  onClose,
}: {
  item: RegistryComponentItem | null;
  onClose: () => void;
}) {
  const { presetId, springTransition } = useKinoTheme();
  const { locale, messages } = useLocale();
  const [tab, setTab] = React.useState<InspectorTab>('preview');
  const [viewport, setViewport] = React.useState<'desktop' | 'mobile'>('desktop');
  const [pm, setPm] = React.useState<PackageManager>('npm');
  const [copiedTarget, setCopiedTarget] = React.useState<'cli' | 'code' | 'json' | null>(null);

  const handleClose = React.useCallback(() => {
    setTab('preview');
    setViewport('desktop');
    onClose();
  }, [onClose]);

  React.useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, handleClose]);

  const cliCommand = item ? buildCliCommand(pm, item.slug, 'add') : '';
  const registryJsonString = React.useMemo(() => {
    if (!item) return '';
    return JSON.stringify(buildRegistryItemJson(item.slug, presetId, locale), null, 2);
  }, [item, presetId, locale]);

  const jsonHref = item
    ? `/r/${item.slug}.json?preset=${presetId}${locale === 'en' ? '&lang=en' : ''}`
    : '';

  const copyText = async (text: string, target: 'cli' | 'code' | 'json') => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Clipboard fallback
    }
    setCopiedTarget(target);
    setTimeout(() => setCopiedTarget(null), 1600);
  };

  return (
    <AnimatePresence>
      {item && (
        <div className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4">
          <motion.button
            type="button"
            aria-label={messages.inspector.closeOverlayAria}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-[2px]"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${messages.inspector.dialogAriaPrefix} ${item.title}`}
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={springTransition}
            className="relative z-10 flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-t-3xl border border-border bg-surface shadow-2xl sm:rounded-3xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-border px-5 py-4 sm:px-6">
              <div>
                <p className="text-xs text-muted-foreground">
                  {item.categoryLabel} <span aria-hidden="true">·</span> {item.sizeKb}{' '}
                  <span aria-hidden="true">·</span> {item.targetPath}
                </p>
                <h3 className="mt-1 font-serif text-xl font-medium text-foreground sm:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                  {item.description}
                </p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label={messages.inspector.closeWindowAria}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-surface-muted hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* CLI Quick Install Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-background px-5 py-3 sm:px-6">
              <div className="flex items-center gap-1">
                {PACKAGE_MANAGERS.map((manager) => (
                  <button
                    key={manager}
                    type="button"
                    onClick={() => setPm(manager)}
                    className={
                      pm === manager
                        ? 'rounded-md bg-accent-soft px-2.5 py-1 text-xs font-medium text-accent-foreground'
                        : 'rounded-md px-2.5 py-1 text-xs font-medium text-muted-foreground hover:text-foreground'
                    }
                  >
                    {manager}
                  </button>
                ))}
              </div>

              <div className="flex min-w-0 flex-1 items-center justify-end gap-2">
                <div className="flex min-w-0 items-center gap-2 overflow-x-auto rounded-lg border border-border bg-surface px-3 py-1.5 font-mono text-xs text-foreground">
                  <Terminal className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                  <span className="whitespace-nowrap">{cliCommand}</span>
                </div>
                <button
                  type="button"
                  onClick={() => copyText(cliCommand, 'cli')}
                  className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-lg bg-primary px-3 text-xs font-medium text-primary-foreground whitespace-nowrap"
                >
                  {copiedTarget === 'cli' ? (
                    <>
                      <Check className="h-3.5 w-3.5" /> {messages.inspector.copied}
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" /> {messages.inspector.copyCli}
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Tabs & Viewport Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-2.5 sm:px-6">
              <div role="tablist" aria-label={messages.inspector.viewModeTablistAria} className="flex items-center gap-1">
                {(
                  [
                    { id: 'preview', label: messages.inspector.tabPreview, icon: Eye },
                    { id: 'code', label: messages.inspector.tabCode, icon: Code2 },
                    { id: 'json', label: messages.inspector.tabJson, icon: FileJson },
                  ] as const
                ).map((entry) => {
                  const Icon = entry.icon;
                  const active = tab === entry.id;
                  return (
                    <button
                      key={entry.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setTab(entry.id)}
                      className={
                        active
                          ? 'inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-accent-soft px-3 text-xs font-medium text-accent-foreground whitespace-nowrap'
                          : 'inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3 text-xs font-medium text-muted-foreground hover:bg-surface-muted hover:text-foreground whitespace-nowrap'
                      }
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {entry.label}
                    </button>
                  );
                })}
              </div>

              {tab === 'preview' && (
                <div className="flex items-center gap-1 rounded-lg border border-border bg-background p-1">
                  <button
                    type="button"
                    onClick={() => setViewport('desktop')}
                    aria-pressed={viewport === 'desktop'}
                    className={
                      viewport === 'desktop'
                        ? 'inline-flex min-h-[34px] items-center gap-1.5 rounded-md bg-surface px-2.5 text-xs font-medium text-foreground shadow-2xs whitespace-nowrap'
                        : 'inline-flex min-h-[34px] items-center gap-1.5 rounded-md px-2.5 text-xs font-medium text-muted-foreground hover:text-foreground whitespace-nowrap'
                    }
                  >
                    <Monitor className="h-3.5 w-3.5" />
                    {messages.inspector.viewportDesktop}
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewport('mobile')}
                    aria-pressed={viewport === 'mobile'}
                    className={
                      viewport === 'mobile'
                        ? 'inline-flex min-h-[34px] items-center gap-1.5 rounded-md bg-surface px-2.5 text-xs font-medium text-foreground shadow-2xs whitespace-nowrap'
                        : 'inline-flex min-h-[34px] items-center gap-1.5 rounded-md px-2.5 text-xs font-medium text-muted-foreground hover:text-foreground whitespace-nowrap'
                    }
                  >
                    <Smartphone className="h-3.5 w-3.5" />
                    {messages.inspector.viewportMobile}
                  </button>
                </div>
              )}
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-6">
              {tab === 'preview' && (
                <div className="space-y-6">
                  <div className="flex justify-center">
                    <motion.div
                      layout
                      transition={springTransition}
                      className={
                        viewport === 'mobile'
                          ? 'flex min-h-[300px] w-full max-w-[390px] flex-col items-center justify-center rounded-3xl border-2 border-border bg-background p-6 shadow-sm'
                          : 'flex min-h-[300px] w-full flex-col items-center justify-center rounded-2xl border border-border bg-background p-8'
                      }
                    >
                      {viewport === 'mobile' && (
                        <div className="mb-5 h-1.5 w-14 rounded-full bg-border" />
                      )}
                      <RegistryDemoRenderer slug={item.slug} instanceId="inspector" />
                    </motion.div>
                  </div>

                  {/* Mobile Note & Props Table */}
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    <div className="rounded-xl border border-border bg-background p-4">
                      <p className="text-xs font-medium text-primary">
                        {messages.inspector.mobileOptimizationHeading}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                        {item.mobileNote}
                      </p>
                      <p className="mt-3 font-mono text-[11px] text-muted-foreground">
                        {messages.inspector.dependenciesLabel} {item.dependencies.join(', ')}
                      </p>
                    </div>

                    <div className="overflow-x-auto rounded-xl border border-border bg-background p-4 md:col-span-2">
                      <p className="mb-2 text-xs font-medium text-foreground">
                        {messages.inspector.propsHeading}
                      </p>
                      <table className="w-full text-left text-xs">
                        <thead className="border-b border-border text-muted-foreground">
                          <tr>
                            <th className="py-1.5 pr-3 font-medium">{messages.inspector.propColName}</th>
                            <th className="py-1.5 pr-3 font-medium">{messages.inspector.propColType}</th>
                            <th className="py-1.5 font-medium">{messages.inspector.propColDesc}</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border/60">
                          {item.propsSummary.map((prop) => (
                            <tr key={prop.name}>
                              <td className="py-2 pr-3 font-mono text-primary">
                                {prop.name}
                              </td>
                              <td className="py-2 pr-3 font-mono text-muted-foreground">
                                {prop.type}
                              </td>
                              <td className="py-2 text-muted-foreground">
                                {prop.description}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {tab === 'code' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-muted-foreground">
                      {item.targetPath}
                    </span>
                    <button
                      type="button"
                      onClick={() => copyText(item.sourceCode, 'code')}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-border bg-background px-3 text-xs font-medium text-foreground hover:bg-surface-muted"
                    >
                      {copiedTarget === 'code' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-primary" /> {messages.inspector.copiedCode}
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" /> {messages.inspector.copyTsx}
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="max-h-[420px] overflow-auto rounded-xl border border-border bg-background p-4 font-mono text-xs leading-relaxed text-foreground">
                    <code>{item.sourceCode}</code>
                  </pre>
                </div>
              )}

              {tab === 'json' && (
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <a
                      href={jsonHref}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono text-xs text-primary underline underline-offset-4"
                    >
                      {jsonHref}
                    </a>
                    <button
                      type="button"
                      onClick={() => copyText(registryJsonString, 'json')}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-border bg-background px-3 text-xs font-medium text-foreground hover:bg-surface-muted"
                    >
                      {copiedTarget === 'json' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-primary" /> {messages.inspector.copiedJson}
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" /> {messages.inspector.copyJson}
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="max-h-[420px] overflow-auto rounded-xl border border-border bg-background p-4 font-mono text-xs leading-relaxed text-foreground">
                    <code>{registryJsonString}</code>
                  </pre>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
