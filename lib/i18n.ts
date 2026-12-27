export const LOCALES = ["id", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "id";

/** Text that differs per language. */
export type Localized<T> = Record<Locale, T>;

export const OG_LOCALE: Localized<string> = { id: "id_ID", en: "en_US" };
export const LANGUAGE_TAG: Localized<string> = { id: "id-ID", en: "en-US" };

export const isLocale = (value: unknown): value is Locale => LOCALES.includes(value as Locale);

/** Indonesian pages live at the root, English ones under /en: "/blog" becomes "/en/blog". */
export function localePath(locale: Locale, path: string): string {
  if (locale === DEFAULT_LOCALE) return path;
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

/** Splits "/en/blog" into its language and the path both languages share. */
export function splitLocalePath(pathname: string): { locale: Locale; path: string } {
  const match = pathname.match(/^\/en(\/.*)?$/);
  return match ? { locale: "en", path: match[1] || "/" } : { locale: "id", path: pathname };
}

export function formatDate(locale: Locale, date: string, month: "short" | "long" = "long"): string {
  return new Date(date).toLocaleDateString(LANGUAGE_TAG[locale], {
    day: "numeric",
    month,
    year: "numeric",
    timeZone: "Asia/Jakarta",
  });
}
