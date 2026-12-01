import { NextRequest, NextResponse } from 'next/server';
import { buildRegistryItemJson, buildRootRegistryJson } from '@/lib/registry-data';
import { THEME_PRESETS, buildThemeRegistryJson } from '@/lib/themes';

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ name: string }> }
) {
  const { name } = await context.params;
  const normalized = name.replace(/\.json$/i, '').trim().toLowerCase();
  const preset = request.nextUrl.searchParams.get('preset') ?? 'indigo-slate';
  const radius = request.nextUrl.searchParams.get('radius') ?? '0.75rem';
  const origin = request.nextUrl.origin;

  if (normalized === 'registry' || normalized === 'index') {
    return NextResponse.json(buildRootRegistryJson(origin), {
      headers: {
        'Cache-Control': 'public, max-age=60',
        'Access-Control-Allow-Origin': '*',
      },
    });
  }

  if (normalized.startsWith('theme-')) {
    const themeId = normalized.slice('theme-'.length);
    const matchedPreset = THEME_PRESETS.find((t) => t.id === themeId);
    if (!matchedPreset) {
      return NextResponse.json(
        { error: `Preset màu "${themeId}" không tồn tại trong Kino UI Registry.` },
        { status: 404 }
      );
    }
    return NextResponse.json(buildThemeRegistryJson(matchedPreset, radius), {
      headers: {
        'Cache-Control': 'public, max-age=60',
        'Access-Control-Allow-Origin': '*',
      },
    });
  }

  const item = buildRegistryItemJson(normalized, preset);
  if (!item) {
    return NextResponse.json(
      {
        error: `Component "${normalized}" không tồn tại trong Kino UI Registry.`,
      },
      { status: 404 }
    );
  }

  return NextResponse.json(item, {
    headers: {
      'Cache-Control': 'public, max-age=60',
      'Access-Control-Allow-Origin': '*',
    },
  });
}
