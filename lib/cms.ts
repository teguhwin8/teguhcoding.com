import { unstable_cache } from "next/cache";
import { getPayload, type Where } from "payload";
import config from "@payload-config";
import type { Media, Post as PostDoc, Project as ProjectDoc } from "@/payload-types";
import { toDescription } from "@/lib/seo";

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
  groups: { category: string; items: { name: string; price: string }[] }[];
  terms: string[];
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
  return line
    .replace(/^#+\s+/, "")
    .replace(/[*_`~[\]]/g, "")
    .trim();
}

function toSummary(doc: PostDoc): PostSummary {
  return {
    slug: doc.slug,
    title: doc.title,
    source_url: doc.sourceUrl || "#",
    tags: doc.tags ?? [],
    date: doc.publishedAt,
    updated: doc.revisedAt ?? undefined,
    cover_image: mediaUrl(doc.cover) ?? doc.coverUrl ?? null,
    excerpt: firstLine(doc.content),
    description: toDescription(doc.content, 140),
    readingTime: readingTime(doc.content),
  };
}

const toPost = (doc: PostDoc): BlogPost => ({ ...toSummary(doc), content: doc.content });

const livePosts = (extra: Where[] = []): Where => ({
  and: [
    { _status: { equals: "published" } },
    { publishedAt: { less_than_equal: new Date().toISOString() } },
    ...extra,
  ],
});

async function findPosts(where: Where, limit = 0): Promise<PostDoc[]> {
  const payload = await getPayload({ config });
  const { docs } = await payload.find({
    collection: "posts",
    where,
    sort: "-publishedAt",
    depth: 1,
    limit,
    pagination: false,
  });
  return docs;
}

/** All live posts, newest first, without their full text. */
export const getAllPosts = unstable_cache(
  async (): Promise<PostSummary[]> => (await findPosts(livePosts())).map(toSummary),
  ["cms-all-posts"],
  { tags: ["posts"], revalidate: REVALIDATE_SECONDS },
);

export const getPostBySlug = unstable_cache(
  async (slug: string): Promise<BlogPost | null> => {
    const [doc] = await findPosts(livePosts([{ slug: { equals: slug } }]), 1);
    return doc ? toPost(doc) : null;
  },
  ["cms-post-by-slug"],
  { tags: ["posts"], revalidate: REVALIDATE_SECONDS },
);

/** Latest version of a post, drafts included. Only call this for a logged-in admin. */
export async function getPostPreview(slug: string): Promise<BlogPost | null> {
  const payload = await getPayload({ config });
  const { docs } = await payload.find({
    collection: "posts",
    where: { slug: { equals: slug } },
    draft: true,
    depth: 1,
    limit: 1,
    pagination: false,
  });
  return docs[0] ? toPost(docs[0]) : null;
}

export async function searchPosts(query: string): Promise<PostSummary[]> {
  const text = query.trim();
  if (!text) return [];
  const docs = await findPosts(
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
  return docs.map(toSummary);
}

function toProject(doc: ProjectDoc): Project {
  return {
    slug: doc.slug,
    title: doc.title,
    description: doc.description,
    longDescription: doc.longDescription,
    features: doc.features ?? [],
    technologies: doc.technologies ?? [],
    image: mediaUrl(doc.image) ?? doc.imageUrl ?? "/logo.png",
    link: `/projects/${doc.slug}`,
    demo: doc.demo || null,
  };
}

export const getProjects = unstable_cache(
  async (): Promise<Project[]> => {
    const payload = await getPayload({ config });
    const { docs } = await payload.find({
      collection: "projects",
      sort: "_order",
      depth: 1,
      pagination: false,
    });
    return docs.map(toProject);
  },
  ["cms-projects"],
  { tags: ["projects"], revalidate: REVALIDATE_SECONDS },
);

export const getServices = unstable_cache(
  async (): Promise<Services> => {
    const payload = await getPayload({ config });
    const doc = await payload.findGlobal({ slug: "services", depth: 0 });
    return {
      groups: (doc.groups ?? []).map((group) => ({
        category: group.category,
        items: group.items.map(({ name, price }) => ({ name, price })),
      })),
      terms: (doc.terms ?? []).map((term) => term.text),
      faq: (doc.faq ?? []).map(({ question, answer }) => ({ question, answer })),
      metaDescription: doc.metaDescription,
    };
  },
  ["cms-services"],
  { tags: ["services"], revalidate: REVALIDATE_SECONDS },
);
