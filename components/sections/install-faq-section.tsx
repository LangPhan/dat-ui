'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, ChevronDown, Copy, Terminal } from 'lucide-react';
import { buildCliCommand, type PackageManager } from '@/lib/registry-data';
import { useLocale } from '@/components/locale-provider';
import type { FaqGroupId } from '@/lib/messages';

const PACKAGE_MANAGERS: PackageManager[] = ['npm', 'pnpm', 'yarn', 'bun'];

export function InstallFaqSection() {
  const { locale, messages } = useLocale();
  const [pm, setPm] = React.useState<PackageManager>('pnpm');
  const [copiedStep, setCopiedStep] = React.useState<number | null>(null);
  const [faqGroup, setFaqGroup] = React.useState<FaqGroupId>('setup');
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);

  const steps = React.useMemo(
    () => [
      {
        title: messages.installFaq.step1Title,
        cmd: buildCliCommand(pm, '', 'init'),
      },
      {
        title: messages.installFaq.step2Title,
        cmd: buildCliCommand(pm, '', 'registry', 'https://dat-ui.vercel.app'),
      },
      {
        title: messages.installFaq.step3Title,
        cmd: buildCliCommand(pm, 'swipe-card-stack', 'add'),
      },
    ],
    [pm, messages]
  );

  const faqGroups = messages.installFaq.faqGroups;
  const activeFaqItems =
    faqGroups.find((g) => g.id === faqGroup)?.items ?? faqGroups[0].items;
  const registryHref = locale === 'en' ? '/r/registry.json?lang=en' : '/r/registry.json';

  const copyCommand = async (cmd: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(cmd);
    } catch {
      // Clipboard fallback
    }
    setCopiedStep(idx);
    setTimeout(() => setCopiedStep(null), 1500);
  };

  return (
    <section id="install" className="border-b border-border bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-primary">
            {messages.installFaq.eyebrow}
          </p>
          <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl text-balance">
            {messages.installFaq.heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {messages.installFaq.description}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Interactive CLI Terminal Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-5 sm:p-6 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-2 border-b border-border pb-3.5">
                <span className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
                  <Terminal className="h-4 w-4 text-primary" />
                  install-dat-ui.sh
                </span>
                <div className="flex items-center gap-1">
                  {PACKAGE_MANAGERS.map((manager) => (
                    <button
                      key={manager}
                      type="button"
                      onClick={() => setPm(manager)}
                      className={
                        pm === manager
                          ? 'rounded-md bg-accent-soft px-2 py-1 text-xs font-medium text-accent-foreground'
                          : 'rounded-md px-2 py-1 text-xs font-medium text-muted-foreground hover:text-foreground'
                      }
                    >
                      {manager}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4 space-y-3.5">
                {steps.map((step, idx) => (
                  <div
                    key={step.title}
                    className="rounded-xl border border-border bg-background p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-muted-foreground">
                        {step.title}
                      </span>
                      <button
                        type="button"
                        onClick={() => copyCommand(step.cmd, idx)}
                        aria-label={`${messages.installFaq.copyStepAriaPrefix} ${step.title}`}
                        className="inline-flex min-h-[32px] items-center gap-1 rounded-md px-2 text-xs font-medium text-foreground hover:bg-surface-muted"
                      >
                        {copiedStep === idx ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-primary" /> {messages.installFaq.copied}
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" /> {messages.installFaq.copy}
                          </>
                        )}
                      </button>
                    </div>
                    <p className="mt-2 overflow-x-auto font-mono text-xs text-foreground whitespace-nowrap">
                      <span className="mr-1.5 text-primary">$</span>
                      {step.cmd}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-border pt-4 text-xs text-muted-foreground">
              <span>{messages.installFaq.outputNote}</span>
              <a
                href={registryHref}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-primary underline underline-offset-4"
              >
                /r/registry.json
              </a>
            </div>
          </div>

          {/* Right: Interactive Tabbed FAQ */}
          <div id="faq" className="lg:col-span-7">
            <div
              role="tablist"
              aria-label={messages.installFaq.faqTablistAria}
              className="mb-4 flex flex-wrap items-center gap-1.5"
            >
              {faqGroups.map((group) => {
                const active = group.id === faqGroup;
                return (
                  <button
                    key={group.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setFaqGroup(group.id);
                      setOpenIndex(0);
                    }}
                    className={
                      active
                        ? 'min-h-[42px] rounded-[var(--radius)] bg-primary px-4 text-xs font-medium text-primary-foreground whitespace-nowrap'
                        : 'min-h-[42px] rounded-[var(--radius)] border border-border bg-surface px-4 text-xs font-medium text-muted-foreground hover:text-foreground whitespace-nowrap'
                    }
                  >
                    {group.label}
                  </button>
                );
              })}
            </div>

            <div className="divide-y divide-border rounded-2xl border border-border bg-surface">
              {activeFaqItems.map((entry, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={`${faqGroup}-${entry.num}`}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="flex min-h-[60px] w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-surface-muted/50"
                    >
                      <span className="flex items-start gap-3.5">
                        <span className="mt-0.5 font-mono text-xs tabular-nums text-muted-foreground">
                          {entry.num}
                        </span>
                        <span>
                          <span className="block text-xs text-primary">{entry.tag}</span>
                          <span className="mt-0.5 block text-sm font-semibold text-foreground sm:text-base">
                            {entry.q}
                          </span>
                        </span>
                      </span>
                      <motion.span
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                        className="shrink-0 text-muted-foreground"
                      >
                        <ChevronDown className="h-4 w-4" />
                      </motion.span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="px-5 pb-5 pl-12 text-sm leading-relaxed text-muted-foreground">
                            {entry.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
