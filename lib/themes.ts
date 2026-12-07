import type { Locale } from './i18n';

export type ColorMode = 'light' | 'dark';

export type MotionProfileId = 'spring' | 'snappy' | 'gentle' | 'reduced';

export const THEME_STORAGE_KEY = 'dat-ui-theme-prefs';

export interface ThemePrefs {
  presetId: string;
  colorMode: ColorMode;
  radius: string;
  motionProfileId: MotionProfileId;
}

export interface ThemeTokens {
  background: string;
  foreground: string;
  surface: string;
  surfaceMuted: string;
  border: string;
  mutedForeground: string;
  primary: string;
  primaryForeground: string;
  accentSoft: string;
  accentForeground: string;
  ring: string;
}

export interface ThemePreset {
  id: string;
  name: string;
  vietnameseName: string;
  description: string;
  descriptionEn: string;
  swatch: string;
  secondarySwatch: string;
  light: ThemeTokens;
  dark: ThemeTokens;
}

export interface MotionProfile {
  id: MotionProfileId;
  label: string;
  labelEn: string;
  description: string;
  descriptionEn: string;
  stiffness: number;
  damping: number;
  mass: number;
  duration: number;
}

export const MOTION_PROFILES: Record<MotionProfileId, MotionProfile> = {
  spring: {
    id: 'spring',
    label: 'Mượt (Spring)',
    labelEn: 'Spring',
    description: 'Cân bằng tự nhiên cho mọi tương tác chạm và kéo.',
    descriptionEn: 'Natural balance for every tap, swipe, and drag interaction.',
    stiffness: 360,
    damping: 28,
    mass: 0.9,
    duration: 0.32,
  },
  snappy: {
    id: 'snappy',
    label: 'Nhanh (Snappy)',
    labelEn: 'Snappy',
    description: 'Phản hồi tức thì <= 160ms cho thao tác tốc độ cao.',
    descriptionEn: 'Crisp <= 160ms response tuned for high-speed UI controls.',
    stiffness: 520,
    damping: 34,
    mass: 0.75,
    duration: 0.18,
  },
  gentle: {
    id: 'gentle',
    label: 'Êm (Gentle)',
    labelEn: 'Gentle',
    description: 'Chuyển động khoan thai, mềm mại cho giao diện đọc.',
    descriptionEn: 'Soft, unhurried transitions suited for editorial reading.',
    stiffness: 210,
    damping: 26,
    mass: 1.05,
    duration: 0.42,
  },
  reduced: {
    id: 'reduced',
    label: 'Tối giản',
    labelEn: 'Reduced',
    description: 'Giảm tối đa chuyển động, thân thiện người dùng nhạy cảm.',
    descriptionEn: 'Minimal motion profile respectful of motion sensitivity.',
    stiffness: 800,
    damping: 60,
    mass: 0.5,
    duration: 0.08,
  },
};

export const RADIUS_OPTIONS = [
  { label: 'Sắc nét', labelEn: 'Sharp', value: '0.375rem', px: '6px' },
  { label: 'Cân bằng', labelEn: 'Balanced', value: '0.75rem', px: '12px' },
  { label: 'Mềm mại', labelEn: 'Soft', value: '1rem', px: '16px' },
  { label: 'Bo tròn', labelEn: 'Rounded', value: '1.35rem', px: '22px' },
] as const;

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: 'indigo-slate',
    name: 'Indigo Slate',
    vietnameseName: 'Chàm Hiện Đại',
    description: 'Sắc chàm tinh khiết trên nền giấy trắng lạnh, giàu chiều sâu biên tập.',
    descriptionEn: 'Crisp indigo accents over cool editorial paper with high typographic clarity.',
    swatch: '#4f46e5',
    secondarySwatch: '#eef2ff',
    light: {
      background: '#fafafa',
      foreground: '#141413',
      surface: '#ffffff',
      surfaceMuted: '#f3f3f1',
      border: '#e5e5e2',
      mutedForeground: '#5c5c58',
      primary: '#4f46e5',
      primaryForeground: '#ffffff',
      accentSoft: '#eef2ff',
      accentForeground: '#3730a3',
      ring: '#4f46e5',
    },
    dark: {
      background: '#0d0d10',
      foreground: '#f4f4f6',
      surface: '#15151a',
      surfaceMuted: '#1e1e26',
      border: '#2b2b36',
      mutedForeground: '#a1a1ad',
      primary: '#818cf8',
      primaryForeground: '#0d0d10',
      accentSoft: '#1f1d45',
      accentForeground: '#c7d2fe',
      ring: '#818cf8',
    },
  },
  {
    id: 'emerald-moss',
    name: 'Emerald Moss',
    vietnameseName: 'Ngọc Bích Rêu',
    description: 'Sắc xanh ngọc dịu mắt, dễ đọc ngoài trời và trên màn hình OLED di động.',
    descriptionEn: 'Calm emerald tones tuned for outdoor legibility and OLED mobile displays.',
    swatch: '#047857',
    secondarySwatch: '#ecfdf5',
    light: {
      background: '#f8faf9',
      foreground: '#111a16',
      surface: '#ffffff',
      surfaceMuted: '#eff4f1',
      border: '#dce6e0',
      mutedForeground: '#4b5e54',
      primary: '#047857',
      primaryForeground: '#ffffff',
      accentSoft: '#e6f7ef',
      accentForeground: '#065f46',
      ring: '#047857',
    },
    dark: {
      background: '#0b100e',
      foreground: '#edf5f1',
      surface: '#121a17',
      surfaceMuted: '#1a2520',
      border: '#25352e',
      mutedForeground: '#94ada0',
      primary: '#34d399',
      primaryForeground: '#07140f',
      accentSoft: '#123326',
      accentForeground: '#a7f3d0',
      ring: '#34d399',
    },
  },
  {
    id: 'amber-atelier',
    name: 'Amber Atelier',
    vietnameseName: 'Hổ Phách Studio',
    description: 'Tông vàng hổ phách trầm trên nền đá ấm tinh tế, nổi bật nút hành động.',
    descriptionEn: 'Rich amber highlights set against warm stone surfaces for tactile clarity.',
    swatch: '#b45309',
    secondarySwatch: '#fef3c7',
    light: {
      background: '#faf9f7',
      foreground: '#1c1917',
      surface: '#ffffff',
      surfaceMuted: '#f4f1ec',
      border: '#e7e2da',
      mutedForeground: '#5e564e',
      primary: '#b45309',
      primaryForeground: '#ffffff',
      accentSoft: '#fef3c7',
      accentForeground: '#92400e',
      ring: '#b45309',
    },
    dark: {
      background: '#110f0d',
      foreground: '#f7f3ee',
      surface: '#1a1714',
      surfaceMuted: '#241f1b',
      border: '#342d26',
      mutedForeground: '#ada397',
      primary: '#fbbf24',
      primaryForeground: '#1a1205',
      accentSoft: '#33240d',
      accentForeground: '#fde68a',
      ring: '#fbbf24',
    },
  },
  {
    id: 'crimson-editorial',
    name: 'Crimson Editorial',
    vietnameseName: 'Đỏ Son Tạp Chí',
    description: 'Điểm nhấn đỏ son sắc sảo chuẩn tạp chí thiết kế, độ tương phản cao.',
    descriptionEn: 'Sharp editorial crimson accents paired with high-contrast neutral inks.',
    swatch: '#be123c',
    secondarySwatch: '#fff1f2',
    light: {
      background: '#fbfafa',
      foreground: '#171314',
      surface: '#ffffff',
      surfaceMuted: '#f5f1f2',
      border: '#e8e1e3',
      mutedForeground: '#615458',
      primary: '#be123c',
      primaryForeground: '#ffffff',
      accentSoft: '#ffe4e6',
      accentForeground: '#9f1239',
      ring: '#be123c',
    },
    dark: {
      background: '#110d0e',
      foreground: '#f7f2f3',
      surface: '#1a1416',
      surfaceMuted: '#241c1f',
      border: '#35292d',
      mutedForeground: '#b09da3',
      primary: '#fb7185',
      primaryForeground: '#1b070c',
      accentSoft: '#3b1521',
      accentForeground: '#fecdd3',
      ring: '#fb7185',
    },
  },
  {
    id: 'cobalt-arctic',
    name: 'Cobalt Arctic',
    vietnameseName: 'Xanh Đại Dương',
    description: 'Tông xanh biển chuẩn xác cho ứng dụng fintech, dashboard và SaaS.',
    descriptionEn: 'Precision cobalt blue designed for fintech workflows, dashboards, and SaaS.',
    swatch: '#0369a1',
    secondarySwatch: '#e0f2fe',
    light: {
      background: '#f8fafc',
      foreground: '#0f172a',
      surface: '#ffffff',
      surfaceMuted: '#f0f5fa',
      border: '#dce5ef',
      mutedForeground: '#4c5d72',
      primary: '#0369a1',
      primaryForeground: '#ffffff',
      accentSoft: '#e0f2fe',
      accentForeground: '#075985',
      ring: '#0369a1',
    },
    dark: {
      background: '#0b1017',
      foreground: '#f0f6fc',
      surface: '#121924',
      surfaceMuted: '#1a2433',
      border: '#263447',
      mutedForeground: '#94a7be',
      primary: '#38bdf8',
      primaryForeground: '#081826',
      accentSoft: '#122c44',
      accentForeground: '#bae6fd',
      ring: '#38bdf8',
    },
  },
  {
    id: 'obsidian-mono',
    name: 'Obsidian Mono',
    vietnameseName: 'Đơn Sắc Tối Giản',
    description: 'Tối giản tuyệt đối theo trường phái Thụy Sĩ, tôn vinh chuyển động và chữ.',
    descriptionEn: 'Swiss-inspired pure monochrome putting typography and spring motion first.',
    swatch: '#18181b',
    secondarySwatch: '#f4f4f5',
    light: {
      background: '#fafafa',
      foreground: '#09090b',
      surface: '#ffffff',
      surfaceMuted: '#f4f4f5',
      border: '#e4e4e7',
      mutedForeground: '#52525b',
      primary: '#18181b',
      primaryForeground: '#fafafa',
      accentSoft: '#f4f4f5',
      accentForeground: '#18181b',
      ring: '#18181b',
    },
    dark: {
      background: '#09090b',
      foreground: '#fafafa',
      surface: '#131316',
      surfaceMuted: '#1c1c21',
      border: '#27272d',
      mutedForeground: '#a1a1aa',
      primary: '#f4f4f5',
      primaryForeground: '#09090b',
      accentSoft: '#27272d',
      accentForeground: '#f4f4f5',
      ring: '#e4e4e7',
    },
  },
];

export function getThemePresetById(id: string): ThemePreset {
  return THEME_PRESETS.find((preset) => preset.id === id) ?? THEME_PRESETS[0];
}

export function getThemePresetLabel(
  preset: ThemePreset,
  locale: Locale = 'vi'
): string {
  return locale === 'en' ? preset.name : preset.vietnameseName;
}

export function getThemePresetDescription(
  preset: ThemePreset,
  locale: Locale = 'vi'
): string {
  return locale === 'en' ? preset.descriptionEn : preset.description;
}

export function getMotionProfileLabel(
  profile: MotionProfile,
  locale: Locale = 'vi'
): string {
  return locale === 'en' ? profile.labelEn : profile.label;
}

export function getRadiusOptionLabel(
  option: (typeof RADIUS_OPTIONS)[number],
  locale: Locale = 'vi'
): string {
  return locale === 'en' ? option.labelEn : option.label;
}

export function generateGlobalsCss(
  preset: ThemePreset,
  radius: string,
  locale: Locale = 'vi'
): string {
  const headerLabel =
    locale === 'en' ? preset.name : `${preset.name} (${preset.vietnameseName})`;
  return `/* DAT UI Preset: ${headerLabel} */
@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));

:root {
  --background: ${preset.light.background};
  --foreground: ${preset.light.foreground};
  --surface: ${preset.light.surface};
  --surface-muted: ${preset.light.surfaceMuted};
  --border: ${preset.light.border};
  --muted-foreground: ${preset.light.mutedForeground};
  --primary: ${preset.light.primary};
  --primary-foreground: ${preset.light.primaryForeground};
  --accent-soft: ${preset.light.accentSoft};
  --accent-foreground: ${preset.light.accentForeground};
  --ring: ${preset.light.ring};
  --radius: ${radius};
}

.dark {
  --background: ${preset.dark.background};
  --foreground: ${preset.dark.foreground};
  --surface: ${preset.dark.surface};
  --surface-muted: ${preset.dark.surfaceMuted};
  --border: ${preset.dark.border};
  --muted-foreground: ${preset.dark.mutedForeground};
  --primary: ${preset.dark.primary};
  --primary-foreground: ${preset.dark.primaryForeground};
  --accent-soft: ${preset.dark.accentSoft};
  --accent-foreground: ${preset.dark.accentForeground};
  --ring: ${preset.dark.ring};
}

/* Custom Theme-Reactive Scrollbar */
* {
  scrollbar-width: thin;
  scrollbar-color: color-mix(in oklab, var(--primary) 40%, var(--border)) transparent;
}
::-webkit-scrollbar {
  width: 9px;
  height: 9px;
}
::-webkit-scrollbar-track {
  background: transparent;
}
::-webkit-scrollbar-thumb {
  background-color: color-mix(in oklab, var(--primary) 34%, var(--border));
  border-radius: 9999px;
  border: 2px solid transparent;
  background-clip: content-box;
}
::-webkit-scrollbar-thumb:hover {
  background-color: var(--primary);
}`;
}

export const DEFAULT_THEME_PREFS: ThemePrefs = {
  presetId: THEME_PRESETS[0].id,
  colorMode: 'light',
  radius: '0.75rem',
  motionProfileId: 'spring',
};

const THEME_TOKEN_CSS_VARS: ReadonlyArray<readonly [keyof ThemeTokens, string]> = [
  ['background', '--background'],
  ['foreground', '--foreground'],
  ['surface', '--surface'],
  ['surfaceMuted', '--surface-muted'],
  ['border', '--border'],
  ['mutedForeground', '--muted-foreground'],
  ['primary', '--primary'],
  ['primaryForeground', '--primary-foreground'],
  ['accentSoft', '--accent-soft'],
  ['accentForeground', '--accent-foreground'],
  ['ring', '--ring'],
];

function serializeTokenMap(tokens: ThemeTokens): Record<string, string> {
  const map: Record<string, string> = {};
  for (const [tokenKey, cssVar] of THEME_TOKEN_CSS_VARS) {
    map[cssVar] = tokens[tokenKey];
  }
  return map;
}

export function parseStoredThemePrefs(raw: string | null): ThemePrefs {
  if (!raw) return DEFAULT_THEME_PREFS;
  try {
    const parsed = JSON.parse(raw) as Partial<ThemePrefs> | null;
    if (!parsed || typeof parsed !== 'object') {
      return DEFAULT_THEME_PREFS;
    }
    return {
      presetId:
        typeof parsed.presetId === 'string' &&
        THEME_PRESETS.some((p) => p.id === parsed.presetId)
          ? parsed.presetId
          : DEFAULT_THEME_PREFS.presetId,
      colorMode:
        parsed.colorMode === 'light' || parsed.colorMode === 'dark'
          ? parsed.colorMode
          : DEFAULT_THEME_PREFS.colorMode,
      radius:
        typeof parsed.radius === 'string' &&
        RADIUS_OPTIONS.some((opt) => opt.value === parsed.radius)
          ? parsed.radius
          : DEFAULT_THEME_PREFS.radius,
      motionProfileId:
        typeof parsed.motionProfileId === 'string' &&
        Object.prototype.hasOwnProperty.call(
          MOTION_PROFILES,
          parsed.motionProfileId
        )
          ? (parsed.motionProfileId as MotionProfileId)
          : DEFAULT_THEME_PREFS.motionProfileId,
    };
  } catch {
    return DEFAULT_THEME_PREFS;
  }
}

export function applyThemeToDocument(
  preset: ThemePreset,
  mode: ColorMode,
  radius: string
): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  const tokens = mode === 'dark' ? preset.dark : preset.light;

  root.classList.toggle('dark', mode === 'dark');
  root.style.colorScheme = mode;
  root.dataset.themePreset = preset.id;
  root.dataset.colorMode = mode;

  for (const [tokenKey, cssVar] of THEME_TOKEN_CSS_VARS) {
    root.style.setProperty(cssVar, tokens[tokenKey]);
  }
  root.style.setProperty('--radius', radius);
}

export function buildThemeInitScript(): string {
  const presetsPayload: Record<
    string,
    { light: Record<string, string>; dark: Record<string, string> }
  > = {};
  for (const preset of THEME_PRESETS) {
    presetsPayload[preset.id] = {
      light: serializeTokenMap(preset.light),
      dark: serializeTokenMap(preset.dark),
    };
  }

  const radiiPayload = RADIUS_OPTIONS.map((opt) => opt.value);
  const safeJson = (value: unknown) =>
    JSON.stringify(value).replace(/</g, '\\u003c');

  return `(function(){try{var root=document.documentElement;root.lang=/^\\/en(\\/|$)/.test(location.pathname)?'en':'vi';var presets=${safeJson(presetsPayload)};var radii=${safeJson(radiiPayload)};var defaults=${safeJson({ presetId: DEFAULT_THEME_PREFS.presetId, colorMode: DEFAULT_THEME_PREFS.colorMode, radius: DEFAULT_THEME_PREFS.radius })};var parsed={};try{var raw=window.localStorage.getItem(${safeJson(THEME_STORAGE_KEY)});var candidate=raw?JSON.parse(raw):null;if(candidate&&typeof candidate==='object'){parsed=candidate;}}catch(_){}var presetId=typeof parsed.presetId==='string'&&Object.prototype.hasOwnProperty.call(presets,parsed.presetId)?parsed.presetId:defaults.presetId;var mode=parsed.colorMode==='dark'||parsed.colorMode==='light'?parsed.colorMode:defaults.colorMode;var radius=typeof parsed.radius==='string'&&radii.indexOf(parsed.radius)!==-1?parsed.radius:defaults.radius;var tokens=presets[presetId][mode];root.classList.toggle('dark',mode==='dark');root.style.colorScheme=mode;root.dataset.themePreset=presetId;root.dataset.colorMode=mode;for(var k in tokens){if(Object.prototype.hasOwnProperty.call(tokens,k)){root.style.setProperty(k,tokens[k]);}}root.style.setProperty('--radius',radius);}catch(_){}})();`;
}

function hexToRgb(hex: string): [number, number, number] {
  const cleaned = hex.replace('#', '').trim();
  const full =
    cleaned.length === 3
      ? cleaned
          .split('')
          .map((c) => c + c)
          .join('')
      : cleaned;
  const num = parseInt(full, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function getContrastRatio(hexA: string, hexB: string): number {
  const lumA = relativeLuminance(hexA);
  const lumB = relativeLuminance(hexB);
  const lighter = Math.max(lumA, lumB);
  const darker = Math.min(lumA, lumB);
  return Math.round(((lighter + 0.05) / (darker + 0.05)) * 10) / 10;
}

export function buildThemeRegistryJson(
  preset: ThemePreset,
  radius: string,
  locale: Locale = 'vi'
) {
  return {
    $schema: 'https://ui.shadcn.com/schema/registry-item.json',
    name: `theme-${preset.id}`,
    type: 'registry:style',
    title: `DAT UI Theme — ${preset.name}`,
    description: getThemePresetDescription(preset, locale),
    cssVars: {
      theme: {
        radius,
      },
      light: {
        background: preset.light.background,
        foreground: preset.light.foreground,
        primary: preset.light.primary,
        'primary-foreground': preset.light.primaryForeground,
        border: preset.light.border,
        ring: preset.light.ring,
      },
      dark: {
        background: preset.dark.background,
        foreground: preset.dark.foreground,
        primary: preset.dark.primary,
        'primary-foreground': preset.dark.primaryForeground,
        border: preset.dark.border,
        ring: preset.dark.ring,
      },
    },
  };
}

