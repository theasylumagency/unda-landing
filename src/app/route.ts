import {
  defaultLocale,
  getBrowserLocale,
  getRequestCountry,
  isLocale,
  type Locale,
} from "@/lib/i18n";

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
  const locale =
    getCookieLocale(request) ??
    (getRequestCountry(request) === "GE"
      ? "ka"
      : getBrowserLocale(request.headers.get("accept-language"))) ??
    defaultLocale;

  return Response.redirect(new URL(`/${locale}`, request.url), 307);
}
