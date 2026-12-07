'use client';

import * as React from 'react';
import { Fur } from 'feral-fur';
import { useKinoTheme } from '@/components/theme-provider';
import { useLocale } from '@/components/locale-provider';
import type { ColorMode, ThemePreset } from '@/lib/themes';

export function resolveFurCoatColor(
  preset: ThemePreset,
  colorMode: ColorMode
): string {
  if (preset.id === 'obsidian-mono') {
    return colorMode === 'dark' ? '#d4d4d8' : '#52525b';
  }
  return colorMode === 'dark' ? preset.dark.primary : preset.light.primary;
}

export function FurLogo({
  size = 'header',
}: {
  size?: 'header' | 'footer';
}) {
  const { hydrated, preset, colorMode } = useKinoTheme();
  const { messages } = useLocale();
  const furColor = React.useMemo(
    () => resolveFurCoatColor(preset, colorMode),
    [preset, colorMode]
  );

  const sizeClass =
    size === 'header'
      ? 'h-9 w-[124px] sm:h-10 sm:w-[136px]'
      : 'h-10 w-[136px] sm:h-11 sm:w-[148px]';

  return (
    <span
      data-testid={`fur-logo-${size}`}
      data-fur-color={furColor}
      className="relative inline-flex items-center select-none shrink-0"
      title={messages.furLogo.title}
    >
      <span className="sr-only">DAT UI</span>
      {hydrated ? (
        <Fur
          text="DAT UI"
          color={furColor}
          fluff={1.05}
          density={1.3}
          mess={0.35}
          seed={11}
          pettable
          className={sizeClass}
        />
      ) : (
        <span aria-hidden="true" className={sizeClass} />
      )}
    </span>
  );
}
