'use client';

import * as React from 'react';
import { MotionConfig } from 'motion/react';
import {
  THEME_STORAGE_KEY,
  DEFAULT_THEME_PREFS,
  MOTION_PROFILES,
  applyThemeToDocument,
  getThemePresetById,
  parseStoredThemePrefs,
  type ColorMode,
  type MotionProfile,
  type MotionProfileId,
  type ThemePrefs,
  type ThemePreset,
} from '@/lib/themes';

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? React.useLayoutEffect : React.useEffect;

const emptySubscribe = () => () => {};
const getHydratedClientSnapshot = () => true;
const getHydratedServerSnapshot = () => false;

let clientPrefsCache: ThemePrefs | null = null;
const storeListeners = new Set<() => void>();

function readStoredPrefs(): ThemePrefs {
  if (typeof window === 'undefined') return DEFAULT_THEME_PREFS;
  try {
    return parseStoredThemePrefs(window.localStorage.getItem(THEME_STORAGE_KEY));
  } catch {
    return DEFAULT_THEME_PREFS;
  }
}

function getClientSnapshot(): ThemePrefs {
  if (clientPrefsCache === null) {
    clientPrefsCache = readStoredPrefs();
  }
  return clientPrefsCache;
}

function getServerSnapshot(): ThemePrefs {
  return DEFAULT_THEME_PREFS;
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
  hydrated: boolean;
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
  const hydrated = React.useSyncExternalStore(
    emptySubscribe,
    getHydratedClientSnapshot,
    getHydratedServerSnapshot
  );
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

  useIsomorphicLayoutEffect(() => {
    if (!hydrated) return;
    applyThemeToDocument(preset, prefs.colorMode, prefs.radius);
  }, [hydrated, preset, prefs.colorMode, prefs.radius]);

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
      hydrated,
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
      hydrated,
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
