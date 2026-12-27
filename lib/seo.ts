import type { Metadata } from "next";
import { LOCALES, OG_LOCALE, localePath, type Locale } from "@/lib/i18n";

export const SITE_URL = "https://teguhcoding.com";
export const SITE_NAME = "Teguh Widodo";
export const DEFAULT_OG_IMAGE = "/teguh.jpg";
export const TWITTER_HANDLE = "@teguhcoding";

type OgImage = { url: string; width?: number; height?: number; alt?: string };

const DEFAULT_OG: OgImage = {
  url: DEFAULT_OG_IMAGE,
  width: 800,
  height: 800,
  alt: "Foto profil Teguh Widodo - Software Engineer",
};

export const CONTACT = {
  email: "teguhwin8@gmail.com",
  telephone: "+6285868474405",
  whatsappUrl: "https://wa.me/6285868474405",
};

export const PERSON = {
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: "Teguh Widodo",
  url: `${SITE_URL}/about`,
  image: `${SITE_URL}${DEFAULT_OG_IMAGE}`,
  jobTitle: "Senior Software Engineer",
  homeLocation: { "@type": "Place", name: "Yogyakarta, Indonesia" },
  sameAs: [
    "https://www.linkedin.com/in/teguhwin8/",
    "https://github.com/teguhwin8",
    "https://twitter.com/teguhcoding",
    "https://www.tiktok.com/@teguhcoding.id",
  ],
} as const;

export const ORGANIZATION = {
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#organization`,
  name: "PT Kreasi Web Nusantara",
  url: `${SITE_URL}/jasa-pembuatan-website`,
  email: CONTACT.email,
  telephone: CONTACT.telephone,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Yogyakarta",
    addressCountry: "ID",
  },
  areaServed: { "@type": "Country", name: "Indonesia" },
  founder: { "@id": `${SITE_URL}/#person` },
  sameAs: ["https://www.instagram.com/kreasiwebnusantara/"],
} as const;

interface PageMetadataInput {
  locale: Locale;
  title: string;
  description: string;
  /** Path without the language prefix. */
  path: string;
  /** Languages this page exists in. */
  locales?: readonly Locale[];
  ogTitle?: string;
  ogDescription?: string;
  image?: string | OgImage;
  type?: "website" | "article";
  publishedTime?: string;
  robots?: Metadata["robots"];
}

/**
 * Builds page metadata with canonical URL, hreflang, Open Graph and Twitter tags.
 * Next.js shallow-merges `openGraph` per segment, so every page must
 * restate url/images instead of relying on the root layout.
 */
export function pageMetadata({
  locale,
  title,
  description,
  path,
  locales = LOCALES,
  ogTitle,
  ogDescription,
  image = DEFAULT_OG,
  type = "website",
  publishedTime,
  robots,
}: PageMetadataInput): Metadata {
  const socialTitle = ogTitle ?? title;
  const socialDescription = ogDescription ?? description;
  const url = localePath(locale, path);

  return {
    title,
    description,
    alternates: { canonical: url, ...(locales.length > 1 ? { languages: languageUrls(path) } : {}) },
    openGraph: {
      title: socialTitle,
      description: socialDescription,
      url,
      siteName: SITE_NAME,
      locale: OG_LOCALE[locale],
      type,
      images: [image],
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: socialDescription,
      creator: TWITTER_HANDLE,
      images: [typeof image === "string" ? image : image.url],
    },
    ...(robots ? { robots } : {}),
  };
}

/** hreflang entries for a page that exists in every language. */
export function languageUrls(path: string, base = ""): Record<string, string> {
  return {
    ...Object.fromEntries(LOCALES.map((locale) => [locale, base + localePath(locale, path)])),
    "x-default": base + path,
  };
}

/** Removes the backslashes Markdown uses to keep a symbol literal, as in "1\." or "snake\_case". */
export const stripMarkdownEscapes = (markdown: string): string =>
  markdown.replace(/\\([!-/:-@[-`{-~])/g, "$1");

/** Converts markdown to a plain-text summary suitable for meta descriptions. */
export function toDescription(markdown: string, maxLength = 160): string {
  const text = stripMarkdownEscapes(markdown.replace(/```[\s\S]*?```/g, " "))
    .replace(/`([^`]*)`/g, "$1")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/^\s{0,3}(#{1,6}|>|[-*+]|\d+\.)\s+/gm, "")
    .replace(/[*_~|]+/g, "")
    .replace(/\s+/g, " ")
    .trim();

  if (text.length <= maxLength) return text;
  const cut = text.slice(0, maxLength - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${cut.slice(0, lastSpace > 80 ? lastSpace : cut.length).trim()}…`;
}

export function absoluteUrl(path: string): string {
  return new URL(path, SITE_URL).toString();
}

/** Returns the hostname of a valid http(s) source URL, or null. */
export function sourceHost(url: string | undefined): string | null {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return null;
    return parsed.hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
}

/**
 * Extracts question/answer pairs from a "## FAQ" (or "## Pertanyaan ...")
 * section whose questions are "### " headings.
 */
export function extractFaq(markdown: string): { question: string; answer: string }[] {
  const normalized = markdown.replace(/\r\n/g, "\n");
  const section = normalized.match(
    /^##\s+(?:FAQs?|Pertanyaan[^\n]*)[ \t]*\n([\s\S]*?)(?=^##\s|(?![\s\S]))/im,
  );
  if (!section) return [];
  return section[1]
    .split(/^###\s+/m)
    .slice(1)
    .map((block) => {
      const [questionLine, ...rest] = block.split("\n");
      return {
        question: stripMarkdownEscapes(questionLine).trim(),
        answer: toDescription(rest.join("\n"), 500),
      };
    })
    .filter((item) => item.question && item.answer);
}
