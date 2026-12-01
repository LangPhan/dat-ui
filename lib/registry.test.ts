import test from 'node:test';
import assert from 'node:assert/strict';
import {
  THEME_PRESETS,
  buildThemeRegistryJson,
  generateGlobalsCss,
  getContrastRatio,
  getThemePresetById,
} from './themes';
import {
  REGISTRY_COMPONENTS,
  buildCliCommand,
  buildRegistryItemJson,
  buildRootRegistryJson,
  filterComponents,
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
  const catalog = buildRootRegistryJson('https://datui.dev');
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
