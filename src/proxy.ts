import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  getInitialLocale,
  isLocale,
  type Locale,
} from "@/lib/i18n";

const localeCookie = "unda_locale";
const localeCookieMaxAge = 60 * 60 * 24 * 365;

function persistedLocale(request: NextRequest): Locale | null {
  const value = request.cookies.get(localeCookie)?.value;
  return value && isLocale(value) ? value : null;
}

function resolveLocale(request: NextRequest): Locale {
  return persistedLocale(request) ?? getInitialLocale(request);
}

function rememberLocale(
  response: NextResponse,
  locale: Locale,
  request: NextRequest,
) {
  response.cookies.set(localeCookie, locale, {
    path: "/",
    maxAge: localeCookieMaxAge,
    sameSite: "lax",
    secure: request.nextUrl.protocol === "https:",
  });

  return response;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const firstSegment = pathname.split("/").filter(Boolean)[0];

  if (firstSegment && isLocale(firstSegment)) {
    return rememberLocale(NextResponse.next(), firstSegment, request);
  }

  if (pathname === "/") {
    const locale = resolveLocale(request);
    const url = request.nextUrl.clone();
    url.pathname = `/${locale}`;

    const response = NextResponse.redirect(url);
    response.headers.set("Cache-Control", "private, no-store");
    return rememberLocale(response, locale, request);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)",
  ],
};
