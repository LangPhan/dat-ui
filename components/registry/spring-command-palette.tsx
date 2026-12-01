'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { Command, CornerDownLeft, Palette, Search, Sparkles, Terminal } from 'lucide-react';
import { useKinoTheme } from '@/components/theme-provider';
import { useLocale } from '@/components/locale-provider';

const COMMANDS_VI = [
  { id: 'c1', label: 'Đổi preset màu', shortcut: '⌘P', icon: Palette },
  { id: 'c2', label: 'Cài component CLI', shortcut: '⌘I', icon: Terminal },
  { id: 'c3', label: 'Tùy chỉnh lò xo', shortcut: '⌘M', icon: Sparkles },
];

const COMMANDS_EN = [
  { id: 'c1', label: 'Switch color preset', shortcut: '⌘P', icon: Palette },
  { id: 'c2', label: 'Install component CLI', shortcut: '⌘I', icon: Terminal },
  { id: 'c3', label: 'Tune spring curves', shortcut: '⌘M', icon: Sparkles },
];

export function SpringCommandPaletteDemo({ instanceId = 'cmd' }: { instanceId?: string }) {
  const { springTransition } = useKinoTheme();
  const { locale } = useLocale();
  const [query, setQuery] = React.useState('');
  const [selectedId, setSelectedId] = React.useState('c1');
  const [executedId, setExecutedId] = React.useState<string | null>(null);

  const commands = locale === 'en' ? COMMANDS_EN : COMMANDS_VI;
  const filtered = commands.filter((item) =>
    item.label.toLowerCase().includes(query.trim().toLowerCase())
  );
  const executedCmd = commands.find((c) => c.id === executedId);
  const footerStatus = executedCmd
    ? locale === 'en'
      ? `Executed: ${executedCmd.label}`
      : `Đã chạy: ${executedCmd.label}`
    : locale === 'en'
      ? 'Select a command to run'
      : 'Chọn lệnh để thực thi';

  return (
    <div className="w-full max-w-[290px] overflow-hidden rounded-[var(--radius)] border border-border bg-surface shadow-xs">
      <div className="flex items-center gap-2 border-b border-border px-3 py-2.5">
        <Search className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label={
            locale === 'en'
              ? 'Search commands in Command Palette'
              : 'Tìm lệnh nhanh trong Command Palette'
          }
          placeholder={locale === 'en' ? 'Type a command...' : 'Nhập lệnh nhanh...'}
          className="w-full bg-transparent text-xs text-foreground placeholder:text-muted-foreground focus:outline-none"
        />
        <span className="inline-flex shrink-0 items-center gap-0.5 rounded border border-border bg-surface-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
          <Command className="h-2.5 w-2.5" />K
        </span>
      </div>

      <div className="space-y-1 p-1.5">
        {filtered.length === 0 ? (
          <p className="py-5 text-center text-xs text-muted-foreground">
            {locale === 'en' ? 'No matching commands' : 'Không có lệnh phù hợp'}
          </p>
        ) : (
          filtered.map((item) => {
            const Icon = item.icon;
            const isSelected = selectedId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onMouseEnter={() => setSelectedId(item.id)}
                onFocus={() => setSelectedId(item.id)}
                onClick={() => {
                  setSelectedId(item.id);
                  setExecutedId(item.id);
                }}
                className="relative flex min-h-[38px] w-full items-center justify-between rounded-lg px-2.5 text-left text-xs"
              >
                {isSelected && (
                  <motion.span
                    layoutId={`cmd-highlight-${instanceId}`}
                    transition={springTransition}
                    className="absolute inset-0 rounded-lg bg-accent-soft"
                  />
                )}
                <span className="relative z-10 flex items-center gap-2 font-medium text-foreground">
                  <Icon className="h-3.5 w-3.5 text-primary" />
                  {item.label}
                </span>
                <span className="relative z-10 font-mono text-[10px] text-muted-foreground">
                  {item.shortcut}
                </span>
              </button>
            );
          })
        )}
      </div>

      <div className="flex items-center justify-between border-t border-border bg-surface-muted/60 px-3 py-1.5 text-[11px] text-muted-foreground">
        <span className="truncate">{footerStatus}</span>
        <CornerDownLeft className="h-3 w-3 shrink-0" />
      </div>
    </div>
  );
}
