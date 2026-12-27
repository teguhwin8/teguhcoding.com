import type { Locale } from "@/lib/i18n";

/** File names in public/posts/en, listed by next.config.ts because public/ is not readable on Vercel. */
export const ENGLISH_POST_IMAGES = process.env.ENGLISH_POST_IMAGES ?? "";

const english = new Set(ENGLISH_POST_IMAGES.split(",").filter(Boolean));

/** Points `/posts/x.svg` to `/posts/en/x.svg` in English text, for images that have an English copy. */
export function localizePostImages(locale: Locale, text: string): string {
  if (locale !== "en") return text;
  return text.replace(/\/posts\/([\w.-]+)/g, (path, name) =>
    english.has(name) ? `/posts/en/${name}` : path,
  );
}
