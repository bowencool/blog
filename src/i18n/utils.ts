import { DEFAULT_LOCALE, TAG_LABELS, UI_STRINGS, type Locale, type UiKey } from "./ui";

export function getLangFromUrl(url: URL): Locale {
  return url.pathname === "/zh" || url.pathname.startsWith("/zh/") ? "zh" : DEFAULT_LOCALE;
}

export function t(lang: Locale, key: UiKey, params?: Record<string, string | number>): string {
  let text: string = UI_STRINGS[lang][key] ?? UI_STRINGS[DEFAULT_LOCALE][key];
  if (params) {
    for (const [k, v] of Object.entries(params)) {
      text = text.replaceAll(`{{${k}}}`, String(v));
    }
  }
  return text;
}

export function tTag(lang: Locale, slug: string, fallback?: string): string {
  return TAG_LABELS[lang][slug] ?? TAG_LABELS[DEFAULT_LOCALE][slug] ?? fallback ?? slug;
}

export function localizePath(path: string, lang: Locale): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (lang === DEFAULT_LOCALE) {
    return normalized;
  }
  if (normalized === "/") {
    return `/${lang}/`;
  }
  if (normalized === `/${lang}` || normalized.startsWith(`/${lang}/`)) {
    return normalized;
  }
  return `/${lang}${normalized}`;
}

export function stripLocalePrefix(pathname: string): string {
  if (pathname === "/zh" || pathname === "/zh/") return "/";
  if (pathname.startsWith("/zh/")) return pathname.slice(3);
  return pathname || "/";
}

export function switchLangPath(pathname: string, targetLang: Locale): string {
  const basePath = stripLocalePrefix(pathname);
  return localizePath(basePath, targetLang);
}

export function formatDate(date: Date, lang: Locale): string {
  const locale = lang === "zh" ? "zh-CN" : "en-US";
  return new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: lang === "zh" ? "numeric" : "short",
    day: "numeric",
  }).format(date);
}
