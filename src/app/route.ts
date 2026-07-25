import {
  getInitialLocale,
  isLocale,
  type Locale,
} from "@/lib/i18n";

const localeCookieMaxAge = 60 * 60 * 24 * 365;

function getCookieLocale(request: Request): Locale | null {
  const cookieHeader = request.headers.get("cookie");
  if (!cookieHeader) return null;

  const localeValue = cookieHeader
    .split(";")
    .map((part) => part.trim().split("="))
    .find(([key]) => key === "unda_locale")?.[1];

  return localeValue && isLocale(localeValue) ? localeValue : null;
}

export function GET(request: Request) {
  const locale = getCookieLocale(request) ?? getInitialLocale(request);
  const secure = new URL(request.url).protocol === "https:" ? "; Secure" : "";

  return new Response(null, {
    status: 307,
    headers: {
      "Cache-Control": "private, no-store",
      Location: new URL(`/${locale}`, request.url).toString(),
      "Set-Cookie": `unda_locale=${locale}; Path=/; Max-Age=${localeCookieMaxAge}; SameSite=Lax${secure}`,
    },
  });
}
