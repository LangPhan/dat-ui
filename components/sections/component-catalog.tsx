'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { Code2, Search } from 'lucide-react';
import {
  REGISTRY_COMPONENTS,
  filterComponents,
  getCategoryOptions,
  getLocalizedComponent,
  type ComponentCategory,
} from '@/lib/registry-data';
import { useLocale } from '@/components/locale-provider';
import { RegistryDemoRenderer } from '@/components/registry/demo-renderer';
import { ComponentInspector } from './component-inspector';

export function ComponentCatalog() {
  const { locale, messages } = useLocale();
  const [category, setCategory] = React.useState<ComponentCategory>('all');
  const [query, setQuery] = React.useState('');
  const [activeSlug, setActiveSlug] = React.useState<string | null>(null);

  const categoryOptions = React.useMemo(
    () => getCategoryOptions(locale),
    [locale]
  );

  const localizedComponents = React.useMemo(
    () =>
      REGISTRY_COMPONENTS.map((item) => getLocalizedComponent(item, locale)),
    [locale]
  );

  const visibleItems = React.useMemo(
    () => filterComponents(localizedComponents, category, query),
    [localizedComponents, category, query]
  );

  const activeItem = React.useMemo(
    () =>
      activeSlug
        ? localizedComponents.find((item) => item.slug === activeSlug) ?? null
        : null,
    [localizedComponents, activeSlug]
  );

  return (
    <section id="components" className="border-b border-border bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-primary">
              {messages.catalog.eyebrow}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl text-balance">
              {messages.catalog.headingPrefix}
              {REGISTRY_COMPONENTS.length}
              {messages.catalog.headingSuffix}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {messages.catalog.description}
            </p>
          </div>

          {/* Filter & Search Toolbar */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label={messages.catalog.searchAria}
                placeholder={messages.catalog.searchPlaceholder}
                className="h-11 w-full rounded-[var(--radius)] border border-border bg-surface pr-3 pl-9 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none sm:w-52"
              />
            </div>

            <div
              role="tablist"
              aria-label={messages.catalog.categoryTablistAria}
              className="flex items-center gap-1 overflow-x-auto rounded-[var(--radius)] border border-border bg-surface-muted p-1"
            >
              {categoryOptions.map((option) => {
                const isSelected = category === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setCategory(option.id)}
                    className={
                      isSelected
                        ? 'min-h-[38px] rounded-[calc(var(--radius)-4px)] bg-surface px-3 text-xs font-medium text-foreground shadow-2xs whitespace-nowrap shrink-0'
                        : 'min-h-[38px] rounded-[calc(var(--radius)-4px)] px-3 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground whitespace-nowrap shrink-0'
                    }
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Live Component Cards Grid */}
        {visibleItems.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-border bg-surface p-10 text-center">
            <p className="text-sm font-medium text-foreground">
              {messages.catalog.emptyPrefix}
              {query}
              {messages.catalog.emptySuffix}
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('all');
                setQuery('');
              }}
              className="mt-4 inline-flex min-h-[42px] items-center rounded-[var(--radius)] bg-primary px-4 text-xs font-medium text-primary-foreground"
            >
              {messages.catalog.showAllCta}
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {visibleItems.map((item) => (
              <motion.article
                key={item.slug}
                layout
                className="flex flex-col overflow-hidden rounded-2xl border border-border bg-surface"
              >
                {/* Interactive Preview Stage */}
                <div className="flex min-h-[250px] items-center justify-center border-b border-border/80 bg-background/70 p-6">
                  <RegistryDemoRenderer slug={item.slug} instanceId={item.slug} />
                </div>

                {/* Card Footer Info & Inspector Trigger */}
                <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span>{item.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{item.sizeKb}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono">@dat-ui/{item.slug}</span>
                    </div>
                    <h3 className="mt-1.5 text-lg font-semibold text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-1">
                    <span className="truncate text-xs text-muted-foreground">
                      {item.subtitle}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveSlug(item.slug)}
                      className="inline-flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-[var(--radius)] border border-border bg-background px-3.5 text-xs font-medium text-foreground transition-colors hover:border-primary/50 hover:bg-surface-muted whitespace-nowrap"
                    >
                      <Code2 className="h-3.5 w-3.5 text-primary" />
                      {messages.catalog.viewCodeAndInstall}
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}

        {/* Avara-inspired Quick-Jump Component Directory */}
        <div className="mt-12 rounded-2xl border border-border bg-surface p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border pb-4">
            <div>
              <h3 className="text-base font-semibold text-foreground">
                {messages.catalog.quickJumpTitle}
              </h3>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {messages.catalog.quickJumpDescription}
              </p>
            </div>
            <span className="font-mono text-xs tabular-nums text-muted-foreground">
              {REGISTRY_COMPONENTS.length}
              {messages.catalog.quickJumpCountSuffix}
            </span>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {localizedComponents.map((entry) => (
              <button
                key={entry.slug}
                type="button"
                onClick={() => setActiveSlug(entry.slug)}
                className="flex min-h-[44px] items-center justify-between gap-2 rounded-[var(--radius)] border border-border/80 bg-background px-3.5 py-2 text-left text-xs transition-colors hover:border-primary/50 hover:bg-surface-muted"
              >
                <span className="truncate font-medium text-foreground">
                  {entry.title}
                </span>
                <span className="shrink-0 font-mono text-[11px] text-muted-foreground">
                  {entry.sizeKb}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <ComponentInspector item={activeItem} onClose={() => setActiveSlug(null)} />
    </section>
  );
}
