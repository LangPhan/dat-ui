import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildLocalePath,
  getAlternateLocale,
  getNumberLocale,
  isValidLocale,
  resolveLocale,
} from './i18n';
import { enMessages } from './messages/en';
import { viMessages } from './messages/vi';
import { REGISTRY_EN_TRANSLATIONS } from './registry-en';
import {
  DEFAULT_THEME_PREFS,
  MOTION_PROFILES,
  RADIUS_OPTIONS,
  THEME_PRESETS,
  THEME_STORAGE_KEY,
  buildThemeInitScript,
  buildThemeRegistryJson,
  generateGlobalsCss,
  getContrastRatio,
  getMotionProfileLabel,
  getRadiusOptionLabel,
  getThemePresetById,
  getThemePresetDescription,
  getThemePresetLabel,
  parseStoredThemePrefs,
} from './themes';
import {
  REGISTRY_COMPONENTS,
  buildCliCommand,
  buildRegistryItemJson,
  buildRootRegistryJson,
  filterComponents,
  getCategoryOptions,
  getLocalizedComponent,
} from './registry-data';
import {
  PULL_CORD_ACTUATION_THRESHOLD,
  PULL_CORD_MAX_PULL,
  PULL_CORD_MAX_SWAY,
  clampPullCordOffset,
  shouldActuatePullCord,
} from '../components/sections/theme-pull-cord';
import { resolveFurCoatColor } from '../components/sections/fur-logo';
import {
  clearTransformWhenSettled,
  getCatalogCardFlyInVector,
  getQuickJumpFlyInX,
} from '../components/sections/catalog-scroll-reveal';
import {
  advanceCardQueue,
  createInitialCardQueue,
  shouldCommitCardSwipe,
} from '../components/registry/swipe-card-stack';

test('buildCliCommand formats add, registry, and init commands across package managers', () => {
  assert.equal(
    buildCliCommand('npm', 'swipe-card-stack', 'add'),
    'npx shadcn@latest add @dat-ui/swipe-card-stack'
  );
  assert.equal(
    buildCliCommand('pnpm', 'elastic-dock', 'add'),
    'pnpm dlx shadcn@latest add @dat-ui/elastic-dock'
  );
  assert.equal(
    buildCliCommand('bun', 'magnetic-button', 'registry', 'https://example.com'),
    'bunx --bun shadcn@latest registry add @dat-ui=https://example.com/r/{name}.json'
  );
  assert.equal(
    buildCliCommand('yarn', '', 'init'),
    'yarn dlx shadcn@latest init --defaults'
  );
});

test('filterComponents filters by category and Vietnamese/English query accurately', () => {
  const gestureItems = filterComponents(REGISTRY_COMPONENTS, 'gesture', '');
  const navItems = filterComponents(REGISTRY_COMPONENTS, 'navigation', '');
  const feedbackItems = filterComponents(REGISTRY_COMPONENTS, 'feedback', '');
  assert.equal(gestureItems.length, 16);
  assert.equal(navItems.length, 16);
  assert.equal(feedbackItems.length, 16);
  assert.ok(gestureItems.every((i) => i.category === 'gesture'));

  const searchItems = filterComponents(REGISTRY_COMPONENTS, 'all', 'ngón cái');
  assert.ok(searchItems.some((item) => item.slug === 'spring-bottom-sheet'));
  assert.ok(searchItems.some((item) => item.slug === 'radial-thumb-menu'));

  const otpSearch = filterComponents(REGISTRY_COMPONENTS, 'all', 'otp');
  assert.equal(otpSearch.length, 1);
  assert.equal(otpSearch[0].slug, 'animated-otp-input');

  const emptyResult = filterComponents(REGISTRY_COMPONENTS, 'navigation', 'nonexistent-xyz');
  assert.equal(emptyResult.length, 0);
});

test('buildRegistryItemJson produces valid shadcn registry-item schema with embedded source for all 48 components', () => {
  const payload = buildRegistryItemJson('swipe-card-stack', 'emerald-moss');
  assert.ok(payload !== null);
  assert.equal(payload.$schema, 'https://ui.shadcn.com/schema/registry-item.json');
  assert.equal(payload.name, 'swipe-card-stack');
  assert.equal(payload.type, 'registry:ui');
  assert.equal(payload.author, 'DAT UI');
  assert.ok(payload.dependencies.includes('motion'));
  assert.equal(payload.files.length, 1);
  assert.ok(payload.files[0].content.includes('SwipeCardStack'));
  assert.equal(payload.cssVars.light.primary, '#047857');

  for (const item of REGISTRY_COMPONENTS) {
    const itemPayload = buildRegistryItemJson(item.slug);
    assert.ok(itemPayload !== null, `Missing registry payload for ${item.slug}`);
    assert.equal(itemPayload.type, 'registry:ui');
    assert.ok(itemPayload.files[0].content.length > 100, `Empty sourceCode for ${item.slug}`);
  }

  assert.equal(buildRegistryItemJson('unknown-widget'), null);
});

test('buildRootRegistryJson lists all 48 unique registry items under dat-ui', () => {
  const catalog = buildRootRegistryJson('https://dat-ui.vercel.app');
  assert.equal(catalog.$schema, 'https://ui.shadcn.com/schema/registry.json');
  assert.equal(catalog.name, 'dat-ui');
  assert.equal(catalog.items.length, 48);
  assert.equal(catalog.items.length, REGISTRY_COMPONENTS.length);

  const uniqueSlugs = new Set(catalog.items.map((item) => item.name));
  assert.equal(uniqueSlugs.size, 48);
});

test('generateGlobalsCss and buildThemeRegistryJson emit valid tokens and all presets pass WCAG AA contrast', () => {
  const preset = getThemePresetById('amber-atelier');
  assert.equal(preset.id, 'amber-atelier');
  const css = generateGlobalsCss(preset, '1rem');
  assert.ok(css.includes('@custom-variant dark (&:where(.dark, .dark *));'));
  assert.ok(css.includes(`--primary: ${preset.light.primary};`));
  assert.ok(css.includes(`--primary: ${preset.dark.primary};`));
  assert.ok(css.includes('--radius: 1rem;'));
  assert.equal(THEME_PRESETS.length, 6);

  const themeJson = buildThemeRegistryJson(preset, '1rem');
  assert.equal(themeJson.type, 'registry:style');
  assert.equal(themeJson.name, 'theme-amber-atelier');

  for (const theme of THEME_PRESETS) {
    const lightRatio = getContrastRatio(theme.light.primary, theme.light.primaryForeground);
    const darkRatio = getContrastRatio(theme.dark.primary, theme.dark.primaryForeground);
    assert.ok(lightRatio >= 4.5, `${theme.id} light primary contrast ${lightRatio} < 4.5`);
    assert.ok(darkRatio >= 4.5, `${theme.id} dark primary contrast ${darkRatio} < 4.5`);
  }
});

test('shouldActuatePullCord and clampPullCordOffset enforce pull-cord physics bounds and single actuation per pull', () => {
  assert.equal(shouldActuatePullCord(20, false), false);
  assert.equal(shouldActuatePullCord(PULL_CORD_ACTUATION_THRESHOLD, false), true);
  assert.equal(shouldActuatePullCord(PULL_CORD_ACTUATION_THRESHOLD + 12, true), false);

  const clamped = clampPullCordOffset(120, 240);
  assert.equal(clamped.x, PULL_CORD_MAX_SWAY);
  assert.equal(clamped.y, PULL_CORD_MAX_PULL);
});

test('resolveFurCoatColor synchronizes Fur text logo color with active theme preset and color mode', () => {
  const indigo = getThemePresetById('indigo-slate');
  assert.equal(resolveFurCoatColor(indigo, 'light'), '#4f46e5');
  assert.equal(resolveFurCoatColor(indigo, 'dark'), '#818cf8');

  const emerald = getThemePresetById('emerald-moss');
  assert.equal(resolveFurCoatColor(emerald, 'light'), '#047857');
  assert.equal(resolveFurCoatColor(emerald, 'dark'), '#34d399');

  const obsidian = getThemePresetById('obsidian-mono');
  assert.equal(resolveFurCoatColor(obsidian, 'light'), '#52525b');
  assert.equal(resolveFurCoatColor(obsidian, 'dark'), '#d4d4d8');
});

test('SwipeCardStack queue recycling generates unique instanceKey so top card unmounts and re-enters cleanly', () => {
  const initial = createInitialCardQueue([
    { id: 'c1', title: 'One', caption: 'A', metric: '1' },
    { id: 'c2', title: 'Two', caption: 'B', metric: '2' },
    { id: 'c3', title: 'Three', caption: 'C', metric: '3' },
  ]);
  assert.equal(initial[0].instanceKey, 'c1-0');
  assert.equal(initial[1].instanceKey, 'c2-0');

  const afterSwipe = advanceCardQueue(initial);
  assert.equal(afterSwipe[0].id, 'c2');
  assert.equal(afterSwipe[0].instanceKey, 'c2-0');
  assert.equal(afterSwipe[2].id, 'c1');
  assert.equal(afterSwipe[2].instanceKey, 'c1-1');
  assert.notEqual(initial[0].instanceKey, afterSwipe[2].instanceKey);

  assert.equal(shouldCommitCardSwipe(20, 100), 0);
  assert.equal(shouldCommitCardSwipe(68, 50), 1);
  assert.equal(shouldCommitCardSwipe(-68, -50), -1);
  assert.equal(shouldCommitCardSwipe(10, -400), -1);
});

const VI_DIACRITICS_REGEX =
  /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđÀÁẢÃẠĂẰẮẲẴẶÂẦẤẨẪẬÈÉẺẼẸÊỀẾỂỄỆÌÍỈĨỊÒÓỎÕỌÔỒỐỔỖỘƠỜỚỞỠỢÙÚỦŨỤƯỪỨỬỮỰỲÝỶỸỴĐ]/;

function collectStrings(value: unknown, pathPrefix = ''): Array<{ path: string; text: string }> {
  if (typeof value === 'string') {
    return [{ path: pathPrefix, text: value }];
  }
  if (Array.isArray(value)) {
    return value.flatMap((entry, idx) => collectStrings(entry, `${pathPrefix}[${idx}]`));
  }
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([k, v]) =>
      collectStrings(v, pathPrefix ? `${pathPrefix}.${k}` : k)
    );
  }
  return [];
}

test('i18n helpers validate, resolve, and format locale routes and number locales', () => {
  assert.equal(isValidLocale('vi'), true);
  assert.equal(isValidLocale('en'), true);
  assert.equal(isValidLocale('fr'), false);

  assert.equal(resolveLocale('en'), 'en');
  assert.equal(resolveLocale(' EN '), 'en');
  assert.equal(resolveLocale('unknown'), 'vi');
  assert.equal(resolveLocale(undefined), 'vi');

  assert.equal(getAlternateLocale('vi'), 'en');
  assert.equal(getAlternateLocale('en'), 'vi');

  assert.equal(buildLocalePath('en', '/vi'), '/en');
  assert.equal(buildLocalePath('vi', '/en'), '/vi');
  assert.equal(buildLocalePath('en', '/vi/docs', '#themes'), '/en/docs#themes');
  assert.equal(buildLocalePath('en', '/'), '/en');

  assert.equal(getNumberLocale('vi'), 'vi-VN');
  assert.equal(getNumberLocale('en'), 'en-US');
});

test('all 48 registry components and all 105 props have clean English translations with zero Vietnamese leftovers', () => {
  assert.equal(REGISTRY_COMPONENTS.length, 48);
  assert.equal(Object.keys(REGISTRY_EN_TRANSLATIONS).length, 48);

  let totalPropsChecked = 0;
  for (const rawItem of REGISTRY_COMPONENTS) {
    const enTranslation = REGISTRY_EN_TRANSLATIONS[rawItem.slug];
    assert.ok(enTranslation, `Missing English translation entry for ${rawItem.slug}`);

    const localized = getLocalizedComponent(rawItem, 'en');
    assert.ok(localized.subtitle.trim().length > 0);
    assert.ok(localized.description.trim().length > 0);
    assert.ok(localized.mobileNote.trim().length > 0);

    for (const [field, text] of [
      ['subtitle', localized.subtitle],
      ['description', localized.description],
      ['categoryLabel', localized.categoryLabel],
      ['mobileNote', localized.mobileNote],
      ['sourceCode', localized.sourceCode],
    ] as const) {
      assert.equal(
        VI_DIACRITICS_REGEX.test(text),
        false,
        `Vietnamese diacritic found in ${rawItem.slug}.${field}: ${text}`
      );
    }

    assert.equal(
      localized.sourceCode.includes('vi-VN') ||
        localized.sourceCode.includes('Trang ') ||
        localized.sourceCode.includes('₫'),
      false,
      `Vietnamese formatting leftover in ${rawItem.slug}.sourceCode`
    );

    for (const prop of localized.propsSummary) {
      totalPropsChecked += 1;
      assert.ok(
        enTranslation.props[prop.name] && enTranslation.props[prop.name].trim().length > 0,
        `Missing English prop description for ${rawItem.slug}.${prop.name}`
      );
      assert.equal(
        VI_DIACRITICS_REGEX.test(prop.description),
        false,
        `Vietnamese diacritic found in ${rawItem.slug}.propsSummary.${prop.name}: ${prop.description}`
      );
    }
  }

  assert.equal(totalPropsChecked, 105);
  assert.deepEqual(
    getCategoryOptions('en').map((c) => c.label),
    ['All', 'Gestures & Mobile', 'Navigation', 'Feedback & Data']
  );
});

test('filterComponents supports bilingual English and Vietnamese queries on localized lists', () => {
  const localizedEn = REGISTRY_COMPONENTS.map((item) => getLocalizedComponent(item, 'en'));

  const thumbEn = filterComponents(localizedEn, 'all', 'thumb');
  assert.ok(thumbEn.some((i) => i.slug === 'spring-bottom-sheet'));
  assert.ok(thumbEn.some((i) => i.slug === 'radial-thumb-menu'));

  const passwordEn = filterComponents(localizedEn, 'feedback', 'password');
  assert.equal(passwordEn.length, 1);
  assert.equal(passwordEn[0].slug, 'password-strength-meter');

  const sparklineEn = filterComponents(localizedEn, 'feedback', 'sparkline');
  assert.equal(sparklineEn.length, 1);
  assert.equal(sparklineEn[0].slug, 'spring-bar-sparkline');

  const thumbViQueryOnEn = filterComponents(localizedEn, 'all', 'ngón cái');
  assert.ok(thumbViQueryOnEn.some((i) => i.slug === 'spring-bottom-sheet'));
});

test('localized registry JSON, theme JSON, and CSS outputs contain clean English when lang=en', () => {
  const itemJsonEn = buildRegistryItemJson('swipe-card-stack', 'emerald-moss', 'en');
  assert.ok(itemJsonEn !== null);
  assert.equal(VI_DIACRITICS_REGEX.test(JSON.stringify(itemJsonEn)), false);
  assert.ok(itemJsonEn.files[0].content.includes('Next card'));

  const rootJsonEn = buildRootRegistryJson('https://dat-ui.vercel.app', 'en');
  assert.equal(rootJsonEn.items.length, 48);
  assert.equal(VI_DIACRITICS_REGEX.test(JSON.stringify(rootJsonEn)), false);

  for (const preset of THEME_PRESETS) {
    assert.ok(preset.descriptionEn.trim().length > 0);
    assert.equal(VI_DIACRITICS_REGEX.test(getThemePresetLabel(preset, 'en')), false);
    assert.equal(VI_DIACRITICS_REGEX.test(getThemePresetDescription(preset, 'en')), false);

    const themeJsonEn = buildThemeRegistryJson(preset, '0.75rem', 'en');
    assert.equal(VI_DIACRITICS_REGEX.test(JSON.stringify(themeJsonEn)), false);

    const cssEn = generateGlobalsCss(preset, '0.75rem', 'en');
    assert.equal(VI_DIACRITICS_REGEX.test(cssEn), false);
  }

  for (const profile of Object.values(MOTION_PROFILES)) {
    assert.ok(profile.labelEn.trim().length > 0);
    assert.ok(profile.descriptionEn.trim().length > 0);
    assert.equal(VI_DIACRITICS_REGEX.test(getMotionProfileLabel(profile, 'en')), false);
    assert.equal(VI_DIACRITICS_REGEX.test(profile.descriptionEn), false);
  }

  for (const opt of RADIUS_OPTIONS) {
    assert.ok(opt.labelEn.trim().length > 0);
    assert.equal(VI_DIACRITICS_REGEX.test(getRadiusOptionLabel(opt, 'en')), false);
  }
});

test('enMessages and viMessages share matching structure and enMessages has no stray Vietnamese strings', () => {
  const enStrings = collectStrings(enMessages);
  const viStrings = collectStrings(viMessages);
  assert.equal(enStrings.length, viStrings.length);

  for (const entry of enStrings) {
    assert.ok(entry.text.trim().length > 0, `Empty enMessages value at ${entry.path}`);
    if (entry.path === 'header.viLabel') {
      assert.equal(entry.text, 'Tiếng Việt');
      continue;
    }
    assert.equal(
      VI_DIACRITICS_REGEX.test(entry.text),
      false,
      `Unexpected Vietnamese text in enMessages.${entry.path}: ${entry.text}`
    );
  }
});

test('catalog scroll-reveal vectors alternate outside-inward and clear transforms once settled', () => {
  const left = getCatalogCardFlyInVector(0);
  const right = getCatalogCardFlyInVector(1);
  assert.equal(left.side, 'left');
  assert.ok(left.fromX < 0);
  assert.ok(left.fromRotate < 0);
  assert.equal(right.side, 'right');
  assert.ok(right.fromX > 0);
  assert.ok(right.fromRotate > 0);
  assert.equal(left.fromX, -right.fromX);
  assert.equal(left.fromRotate, -right.fromRotate);
  assert.equal(getCatalogCardFlyInVector(2).side, 'left');
  assert.equal(getCatalogCardFlyInVector(3).side, 'right');

  assert.deepEqual(
    [0, 1, 2, 3, 4].map((idx) => getQuickJumpFlyInX(idx)),
    [-36, -14, 14, 36, -36]
  );

  assert.equal(
    clearTransformWhenSettled(
      { x: 0, y: 0, scale: 1, rotate: 0 },
      'translate3d(0px, 0px, 0)'
    ),
    'none'
  );
  assert.equal(
    clearTransformWhenSettled(
      { x: '-0.02px', y: '0.04px', scale: '1', rotate: '0deg' },
      'translateX(-0.02px)'
    ),
    'none'
  );
  assert.equal(
    clearTransformWhenSettled(
      { x: -24, y: 8, scale: 0.97, rotate: -0.5 },
      'translateX(-24px) translateY(8px)'
    ),
    'translateX(-24px) translateY(8px)'
  );
});

function runInitScriptWithMock(
  script: string,
  options: { pathname: string; storedRaw: string | null; initialDark?: boolean }
) {
  const classes = new Set<string>(options.initialDark ? ['dark'] : []);
  const properties = new Map<string, string>();
  const style = {
    colorScheme: '',
    setProperty(key: string, value: string) {
      properties.set(key, value);
    },
  };
  const root = {
    lang: 'vi',
    dataset: {} as Record<string, string>,
    style,
    classList: {
      toggle(token: string, force?: boolean) {
        if (force === undefined) {
          if (classes.has(token)) {
            classes.delete(token);
            return false;
          }
          classes.add(token);
          return true;
        }
        if (force) classes.add(token);
        else classes.delete(token);
        return force;
      },
      contains(token: string) {
        return classes.has(token);
      },
    },
  };
  const mockWindow = {
    localStorage: {
      getItem(key: string) {
        return key === THEME_STORAGE_KEY ? options.storedRaw : null;
      },
    },
  };
  const mockDocument = { documentElement: root };
  const mockLocation = { pathname: options.pathname };

  const exec = new Function('window', 'document', 'location', script);
  exec(mockWindow, mockDocument, mockLocation);

  return { root, properties, classes };
}

test('parseStoredThemePrefs validates stored values and falls back safely on invalid or malformed inputs', () => {
  assert.deepEqual(parseStoredThemePrefs(null), DEFAULT_THEME_PREFS);

  assert.deepEqual(
    parseStoredThemePrefs(
      JSON.stringify({
        presetId: 'emerald-moss',
        colorMode: 'dark',
        radius: '1rem',
        motionProfileId: 'snappy',
      })
    ),
    {
      presetId: 'emerald-moss',
      colorMode: 'dark',
      radius: '1rem',
      motionProfileId: 'snappy',
    }
  );

  assert.deepEqual(
    parseStoredThemePrefs(
      JSON.stringify({
        presetId: 'non-existent',
        colorMode: 'sepia',
        radius: '99px',
        motionProfileId: 'toString',
      })
    ),
    DEFAULT_THEME_PREFS
  );

  assert.deepEqual(parseStoredThemePrefs('{malformed-json'), DEFAULT_THEME_PREFS);
  assert.deepEqual(parseStoredThemePrefs('123'), DEFAULT_THEME_PREFS);
});

test('buildThemeInitScript applies saved preset, color mode, radius, and lang synchronously before paint', () => {
  const script = buildThemeInitScript();

  const emerald = getThemePresetById('emerald-moss');
  const enDark = runInitScriptWithMock(script, {
    pathname: '/en',
    storedRaw: JSON.stringify({
      presetId: 'emerald-moss',
      colorMode: 'dark',
      radius: '1rem',
    }),
  });
  assert.equal(enDark.root.classList.contains('dark'), true);
  assert.equal(enDark.root.style.colorScheme, 'dark');
  assert.equal(enDark.properties.get('--background'), emerald.dark.background);
  assert.equal(enDark.properties.get('--primary'), emerald.dark.primary);
  assert.equal(enDark.properties.get('--radius'), '1rem');
  assert.equal(enDark.root.dataset.themePreset, 'emerald-moss');
  assert.equal(enDark.root.dataset.colorMode, 'dark');
  assert.equal(enDark.root.lang, 'en');

  const amber = getThemePresetById('amber-atelier');
  const viLight = runInitScriptWithMock(script, {
    pathname: '/vi',
    initialDark: true,
    storedRaw: JSON.stringify({
      presetId: 'amber-atelier',
      colorMode: 'light',
      radius: '0.375rem',
    }),
  });
  assert.equal(viLight.root.classList.contains('dark'), false);
  assert.equal(viLight.root.style.colorScheme, 'light');
  assert.equal(viLight.properties.get('--background'), amber.light.background);
  assert.equal(viLight.properties.get('--primary'), amber.light.primary);
  assert.equal(viLight.properties.get('--radius'), '0.375rem');
  assert.equal(viLight.root.dataset.themePreset, 'amber-atelier');
  assert.equal(viLight.root.dataset.colorMode, 'light');
  assert.equal(viLight.root.lang, 'vi');

  const fallback = getThemePresetById(DEFAULT_THEME_PREFS.presetId);
  const corrupted = runInitScriptWithMock(script, {
    pathname: '/vi',
    initialDark: true,
    storedRaw: '{not-valid-json',
  });
  assert.equal(corrupted.root.classList.contains('dark'), false);
  assert.equal(corrupted.root.style.colorScheme, DEFAULT_THEME_PREFS.colorMode);
  assert.equal(corrupted.properties.get('--background'), fallback.light.background);
  assert.equal(corrupted.properties.get('--primary'), fallback.light.primary);
  assert.equal(corrupted.properties.get('--radius'), DEFAULT_THEME_PREFS.radius);
  assert.equal(corrupted.root.dataset.themePreset, DEFAULT_THEME_PREFS.presetId);
  assert.equal(corrupted.root.dataset.colorMode, DEFAULT_THEME_PREFS.colorMode);
  assert.equal(corrupted.root.lang, 'vi');
});
