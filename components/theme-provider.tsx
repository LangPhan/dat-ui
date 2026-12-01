'use client';

import * as React from 'react';
import { MotionConfig } from 'motion/react';
import {
  THEME_PRESETS,
  MOTION_PROFILES,
  applyThemeToDocument,
  getThemePresetById,
  type ColorMode,
  type MotionProfile,
  type MotionProfileId,
  type ThemePreset,
} from '@/lib/themes';

interface ThemeContextValue {
  preset: ThemePreset;
  presetId: string;
  setPresetId: (id: string) => void;
  colorMode: ColorMode;
  setColorMode: (mode: ColorMode) => void;
  toggleColorMode: () => void;
  radius: string;
  setRadius: (radius: string) => void;
  motionProfileId: MotionProfileId;
  setMotionProfileId: (id: MotionProfileId) => void;
  motionProfile: MotionProfile;
  springTransition: {
    type: 'spring';
    stiffness: number;
    damping: number;
    mass: number;
  };
}

const ThemeContext = React.createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [presetId, setPresetId] = React.useState<string>(THEME_PRESETS[0].id);
  const [colorMode, setColorMode] = React.useState<ColorMode>('light');
  const [radius, setRadius] = React.useState<string>('0.75rem');
  const [motionProfileId, setMotionProfileId] = React.useState<MotionProfileId>('spring');

  const preset = React.useMemo(() => getThemePresetById(presetId), [presetId]);
  const motionProfile = MOTION_PROFILES[motionProfileId];

  React.useEffect(() => {
    applyThemeToDocument(preset, colorMode, radius);
  }, [preset, colorMode, radius]);

  const toggleColorMode = React.useCallback(() => {
    setColorMode((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const springTransition = React.useMemo(
    () => ({
      type: 'spring' as const,
      stiffness: motionProfile.stiffness,
      damping: motionProfile.damping,
      mass: motionProfile.mass,
    }),
    [motionProfile.stiffness, motionProfile.damping, motionProfile.mass]
  );

  const value = React.useMemo<ThemeContextValue>(
    () => ({
      preset,
      presetId,
      setPresetId,
      colorMode,
      setColorMode,
      toggleColorMode,
      radius,
      setRadius,
      motionProfileId,
      setMotionProfileId,
      motionProfile,
      springTransition,
    }),
    [
      preset,
      presetId,
      colorMode,
      toggleColorMode,
      radius,
      motionProfileId,
      motionProfile,
      springTransition,
    ]
  );

  return (
    <ThemeContext.Provider value={value}>
      <MotionConfig reducedMotion={motionProfileId === 'reduced' ? 'always' : 'user'}>
        {children}
      </MotionConfig>
    </ThemeContext.Provider>
  );
}

export function useKinoTheme(): ThemeContextValue {
  const ctx = React.useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useKinoTheme must be used within ThemeProvider');
  }
  return ctx;
}
