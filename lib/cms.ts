import { unstable_cache } from "next/cache";
import { getPayload, type Where } from "payload";
import config from "@payload-config";
import type { Media, Post as PostDoc, Project as ProjectDoc } from "@/payload-types";
import { LOCALES, localePath, type Locale } from "@/lib/i18n";
import { ENGLISH_POST_IMAGES, localizePostImages } from "@/lib/post-images";
import { stripMarkdownEscapes, toDescription } from "@/lib/seo";

// Dashboard edits clear these caches right away (see cms/hooks/revalidate.ts). The time limit
// is what makes a scheduled post appear once its publish date passes.
const REVALIDATE_SECONDS = 600;

export interface PostSummary {
  slug: string;
  title: string;
  source_url: string;
  tags: string[];
  date: string;
  updated?: string;
  cover_image: string | null;
  /** First line of the article, shown on cards. */
  excerpt: string;
  /** Plain-text summary for llms.txt. */
  description: string;
  readingTime: number; // in minutes
}

export interface BlogPost extends PostSummary {
  /** Full article body in Markdown. */
  content: string;
}

export interface Project {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  features: string[];
  technologies: string[];
  image: string;
  link: string;
  demo: string | null;
}

export interface Services {
  /** `key` is the Indonesian text, which code can match on in every language. */
  groups: { category: string; items: { key: string; name: string; price: string }[] }[];
  terms: { key: string; text: string }[];
  faq: { question: string; answer: string }[];
  metaDescription: string;
}

function mediaUrl(media: number | Media | null | undefined): string | null {
  return typeof media === "object" ? (media?.url ?? null) : null;
}

function readingTime(text: string): number {
  return Math.max(1, Math.ceil(text.trim().split(/\s+/).length / 200));
}

function firstLine(markdown: string): string {
  const line = markdown.split("\n").find((l) => l.trim().length > 0) ?? "";
  return stripMarkdownEscapes(line)
    .replace(/^#+\s+/, "")
    .replace(/[*_`~[\]]/g, "")
    .trim();
}

function toSummary(doc: PostDoc, locale: Locale): PostSummary {
  // Drafts can still miss their title, text or slug.
  const content = doc.content ?? "";
  const cover = mediaUrl(doc.cover) ?? doc.coverUrl;
  return {
    slug: doc.slug ?? "",
    title: doc.title ?? "",
    source_url: doc.sourceUrl || "#",
    tags: doc.tags ?? [],
    date: doc.publishedAt,
    updated: doc.revisedAt ?? undefined,
    cover_image: cover ? localizePostImages(locale, cover) : null,
    excerpt: firstLine(content),
    description: toDescription(content, 140),
    readingTime: readingTime(content),
  };
}

const toPost = (doc: PostDoc, locale: Locale): BlogPost => ({
  ...toSummary(doc, locale),
  content: localizePostImages(locale, doc.content ?? ""),
});

const livePosts = (extra: Where[] = []): Where => ({
  and: [
    { _status: { equals: "published" } },
    { publishedAt: { less_than_equal: new Date().toISOString() } },
    // Leaves out articles that have no translation in the requested language.
    { title: { exists: true } },
    { content: { exists: true } },
    ...extra,
  ],
});

async function findPosts(locale: Locale, where: Where, limit = 0): Promise<PostDoc[]> {
  const payload = await getPayload({ config });
  const { docs } = await payload.find({
    collection: "posts",
    where,
    locale,
    fallbackLocale: false,
    sort: "-publishedAt",
    depth: 1,
    limit,
    pagination: false,
  });
  return docs;
}

/** All live posts in one language, newest first, without their full text. */
export const getAllPosts = unstable_cache(
  async (locale: Locale): Promise<PostSummary[]> =>
    (await findPosts(locale, livePosts())).map((doc) => toSummary(doc, locale)),
  // A new English image has to replace what is cached.
  ["cms-all-posts", ENGLISH_POST_IMAGES],
  { tags: ["posts"], revalidate: REVALIDATE_SECONDS },
);

export const getPostBySlug = unstable_cache(
  async (locale: Locale, slug: string): Promise<BlogPost | null> => {
    const [doc] = await findPosts(locale, livePosts([{ slug: { equals: slug } }]), 1);
    return doc ? toPost(doc, locale) : null;
  },
  ["cms-post-by-slug", ENGLISH_POST_IMAGES],
  { tags: ["posts"], revalidate: REVALIDATE_SECONDS },
);

/** The languages a live post can be read in. */
export async function getPostLocales(slug: string): Promise<Locale[]> {
  const found = await Promise.all(
    LOCALES.map(async (locale) => (await getAllPosts(locale)).some((post) => post.slug === slug)),
  );
  return LOCALES.filter((_, index) => found[index]);
}

/** Latest version of a post, drafts included. Only call this for a logged-in admin. */
export async function getPostPreview(locale: Locale, id: string): Promise<BlogPost | null> {
  const payload = await getPayload({ config });
  const doc = await payload.findByID({
    collection: "posts",
    id,
    locale,
    fallbackLocale: false,
    draft: true,
    depth: 1,
    disableErrors: true,
  });
  return doc ? toPost(doc, locale) : null;
}

export async function searchPosts(locale: Locale, query: string): Promise<PostSummary[]> {
  const text = query.trim();
  if (!text) return [];
  const docs = await findPosts(
    locale,
    livePosts([
      {
        or: [
          { title: { contains: text } },
          { content: { contains: text } },
          { tags: { contains: text } },
        ],
      },
    ]),
  );
  return docs.map((doc) => toSummary(doc, locale));
}

function toProject(doc: ProjectDoc, locale: Locale): Project {
  return {
    slug: doc.slug,
    title: doc.title,
    description: doc.description,
    longDescription: doc.longDescription,
    features: doc.features ?? [],
    technologies: doc.technologies ?? [],
    image: mediaUrl(doc.image) ?? doc.imageUrl ?? "/logo.png",
    link: localePath(locale, `/projects/${doc.slug}`),
    demo: doc.demo || null,
  };
}

// Projects and services fall back to Indonesian text where a translation is missing.
export const getProjects = unstable_cache(
  async (locale: Locale): Promise<Project[]> => {
    const payload = await getPayload({ config });
    const { docs } = await payload.find({
      collection: "projects",
      locale,
      sort: "_order",
      depth: 1,
      pagination: false,
    });
    return docs.map((doc) => toProject(doc, locale));
  },
  ["cms-projects"],
  { tags: ["projects"], revalidate: REVALIDATE_SECONDS },
);

export const getServices = unstable_cache(
  async (locale: Locale): Promise<Services> => {
    const payload = await getPayload({ config });
    const [doc, original] = await Promise.all([
      payload.findGlobal({ slug: "services", depth: 0, locale }),
      payload.findGlobal({ slug: "services", depth: 0, locale: "id" }),
    ]);
    return {
      groups: (doc.groups ?? []).map((group, g) => ({
        category: group.category,
        items: group.items.map(({ name, price }, i) => ({
          key: original.groups[g].items[i].name,
          name,
          price,
        })),
      })),
      terms: (doc.terms ?? []).map(({ text }, i) => ({ key: original.terms?.[i].text ?? text, text })),
      faq: (doc.faq ?? []).map(({ question, answer }) => ({ question, answer })),
      metaDescription: doc.metaDescription,
    };
  },
  ["cms-services"],
  { tags: ["services"], revalidate: REVALIDATE_SECONDS },
);
