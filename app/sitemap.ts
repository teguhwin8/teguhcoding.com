import { MetadataRoute } from "next";
import { getAllPosts, getProjects } from "@/lib/cms";
import { LOCALES, localePath, type Locale } from "@/lib/i18n";
import { SITE_URL, languageUrls } from "@/lib/seo";

type Entry = Omit<MetadataRoute.Sitemap[number], "url" | "alternates">;

const STATIC_PAGES: ({ path: string } & Entry)[] = [
  { path: "/", changeFrequency: "monthly", priority: 1 },
  { path: "/blog", changeFrequency: "weekly", priority: 0.9 },
  { path: "/projects", changeFrequency: "monthly", priority: 0.8 },
  { path: "/experience", changeFrequency: "monthly", priority: 0.7 },
  { path: "/education", changeFrequency: "monthly", priority: 0.7 },
  { path: "/jasa-pembuatan-website", changeFrequency: "monthly", priority: 0.9 },
  { path: "/about", changeFrequency: "monthly", priority: 0.7 },
  { path: "/contact", changeFrequency: "yearly", priority: 0.5 },
];

/** One sitemap entry per language the page exists in, each pointing to the others. */
function entries(path: string, locales: readonly Locale[], entry: Entry): MetadataRoute.Sitemap {
  return locales.map((locale) => ({
    url: SITE_URL + (path === "/" && locale === "id" ? "" : localePath(locale, path)),
    ...(locales.length > 1 ? { alternates: { languages: languageUrls(path, SITE_URL) } } : {}),
    ...entry,
  }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const [posts, englishPosts, projects] = await Promise.all([
    getAllPosts("id"),
    getAllPosts("en"),
    getProjects("id"),
  ]);
  const indonesianSlugs = new Set(posts.map((post) => post.slug));
  const englishSlugs = new Set(englishPosts.map((post) => post.slug));

  return [
    ...STATIC_PAGES.flatMap(({ path, ...entry }) =>
      // An English blog without articles is not worth a search engine's visit.
      entries(path, path === "/blog" && englishPosts.length === 0 ? ["id"] : LOCALES, {
        lastModified: now,
        ...entry,
      }),
    ),
    ...[...posts, ...englishPosts.filter((post) => !indonesianSlugs.has(post.slug))].flatMap((post) =>
      entries(
        `/blog/${post.slug}`,
        LOCALES.filter((locale) => (locale === "id" ? indonesianSlugs : englishSlugs).has(post.slug)),
        {
          lastModified: new Date(post.updated || post.date),
          changeFrequency: "weekly",
          priority: 0.8,
        },
      ),
    ),
    ...projects.flatMap((project) =>
      entries(`/projects/${project.slug}`, LOCALES, {
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.7,
      }),
    ),
  ];
}
