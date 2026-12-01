import { NextRequest, NextResponse } from 'next/server';
import { DEFAULT_LOCALE } from './lib/i18n';

export function middleware(request: NextRequest) {
  const url = request.nextUrl.clone();
  url.pathname = `/${DEFAULT_LOCALE}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ['/'],
};
