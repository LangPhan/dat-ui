'use client';

import * as React from 'react';
import { MotionConfig } from 'motion/react';
import {
  THEME_PRESETS,
  MOTION_PROFILES,
  RADIUS_OPTIONS,
  applyThemeToDocument,
  getThemePresetById,
  type ColorMode,
  type MotionProfile,
  type MotionProfileId,
  type ThemePreset,
} from '@/lib/themes';

const THEME_STORAGE_KEY = 'dat-ui-theme-prefs';

interface ThemePrefs {
  presetId: string;
  colorMode: ColorMode;
  radius: string;
  motionProfileId: MotionProfileId;
}

const DEFAULT_PREFS: ThemePrefs = {
  presetId: THEME_PRESETS[0].id,
  colorMode: 'light',
  radius: '0.75rem',
  motionProfileId: 'spring',
};

let clientPrefsCache: ThemePrefs | null = null;
const storeListeners = new Set<() => void>();

function readStoredPrefs(): ThemePrefs {
  if (typeof window === 'undefined') return DEFAULT_PREFS;
  try {
    const raw = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (!raw) return DEFAULT_PREFS;
    const parsed = JSON.parse(raw) as Partial<ThemePrefs>;
    return {
      presetId:
        typeof parsed.presetId === 'string' &&
        THEME_PRESETS.some((p) => p.id === parsed.presetId)
          ? parsed.presetId
          : DEFAULT_PREFS.presetId,
      colorMode:
        parsed.colorMode === 'light' || parsed.colorMode === 'dark'
          ? parsed.colorMode
          : DEFAULT_PREFS.colorMode,
      radius:
        typeof parsed.radius === 'string' &&
        RADIUS_OPTIONS.some((opt) => opt.value === parsed.radius)
          ? parsed.radius
          : DEFAULT_PREFS.radius,
      motionProfileId:
        typeof parsed.motionProfileId === 'string' &&
        parsed.motionProfileId in MOTION_PROFILES
          ? (parsed.motionProfileId as MotionProfileId)
          : DEFAULT_PREFS.motionProfileId,
    };
  } catch {
    return DEFAULT_PREFS;
  }
}

function getClientSnapshot(): ThemePrefs {
  if (clientPrefsCache === null) {
    clientPrefsCache = readStoredPrefs();
  }
  return clientPrefsCache;
}

function getServerSnapshot(): ThemePrefs {
  return DEFAULT_PREFS;
}

function updateStoredPrefs(updater: (prev: ThemePrefs) => ThemePrefs): void {
  const next = updater(getClientSnapshot());
  clientPrefsCache = next;
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage write errors
    }
  }
  storeListeners.forEach((listener) => listener());
}

function subscribeThemeStore(listener: () => void): () => void {
  storeListeners.add(listener);
  if (typeof window === 'undefined') {
    return () => {
      storeListeners.delete(listener);
    };
  }
  const onStorage = (event: StorageEvent) => {
    if (event.key === THEME_STORAGE_KEY) {
      clientPrefsCache = readStoredPrefs();
      storeListeners.forEach((cb) => cb());
    }
  };
  window.addEventListener('storage', onStorage);
  return () => {
    storeListeners.delete(listener);
    window.removeEventListener('storage', onStorage);
  };
}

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
  const prefs = React.useSyncExternalStore(
    subscribeThemeStore,
    getClientSnapshot,
    getServerSnapshot
  );

  const preset = React.useMemo(
    () => getThemePresetById(prefs.presetId),
    [prefs.presetId]
  );
  const motionProfile = MOTION_PROFILES[prefs.motionProfileId];

  React.useEffect(() => {
    applyThemeToDocument(preset, prefs.colorMode, prefs.radius);
  }, [preset, prefs.colorMode, prefs.radius]);

  const setPresetId = React.useCallback((presetId: string) => {
    updateStoredPrefs((prev) => ({ ...prev, presetId }));
  }, []);

  const setColorMode = React.useCallback((colorMode: ColorMode) => {
    updateStoredPrefs((prev) => ({ ...prev, colorMode }));
  }, []);

  const toggleColorMode = React.useCallback(() => {
    updateStoredPrefs((prev) => ({
      ...prev,
      colorMode: prev.colorMode === 'light' ? 'dark' : 'light',
    }));
  }, []);

  const setRadius = React.useCallback((radius: string) => {
    updateStoredPrefs((prev) => ({ ...prev, radius }));
  }, []);

  const setMotionProfileId = React.useCallback(
    (motionProfileId: MotionProfileId) => {
      updateStoredPrefs((prev) => ({ ...prev, motionProfileId }));
    },
    []
  );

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
      presetId: prefs.presetId,
      setPresetId,
      colorMode: prefs.colorMode,
      setColorMode,
      toggleColorMode,
      radius: prefs.radius,
      setRadius,
      motionProfileId: prefs.motionProfileId,
      setMotionProfileId,
      motionProfile,
      springTransition,
    }),
    [
      preset,
      prefs.presetId,
      setPresetId,
      prefs.colorMode,
      setColorMode,
      toggleColorMode,
      prefs.radius,
      setRadius,
      prefs.motionProfileId,
      setMotionProfileId,
      motionProfile,
      springTransition,
    ]
  );

  return (
    <ThemeContext.Provider value={value}>
      <MotionConfig
        reducedMotion={prefs.motionProfileId === 'reduced' ? 'always' : 'user'}
      >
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
