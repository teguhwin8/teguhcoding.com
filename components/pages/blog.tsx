import { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { getAllPosts } from "@/lib/cms";
import { localePath, type Locale, type Localized } from "@/lib/i18n";
import ArticleCard from "@/components/article-card";
import TagFilter from "@/components/tag-filter";

interface BlogPageProps {
  locale: Locale;
  searchParams: Promise<{ tag?: string }>;
}

const TEXT: Localized<{ topic: string; description: string; intro: string; empty: string }> = {
  id: {
    topic: "Topik",
    description: "Kumpulan artikel, tutorial, dan berita teknologi terbaru hasil kurasi.",
    intro: "Kumpulan artikel dan wawasan seputar web development, AI, dan teknologi.",
    empty: "Belum ada artikel di topik ini.",
  },
  en: {
    topic: "Topic",
    description: "Curated articles, tutorials, and the latest technology news for developers.",
    intro: "Articles and insights on web development, AI, and technology.",
    empty: "There are no English articles here yet.",
  },
};

export async function blogMetadata({ locale, searchParams }: BlogPageProps): Promise<Metadata> {
  const { tag } = await searchParams;
  const currentTag = tag?.trim();
  const text = TEXT[locale];

  const metadata = pageMetadata({
    locale,
    title: currentTag ? `${text.topic}: ${currentTag} - Blog` : "Developer Feed",
    description: text.description,
    path: currentTag ? `/blog?tag=${encodeURIComponent(currentTag)}` : "/blog",
    // A tag can have articles in one language only.
    ...(currentTag ? { locales: [locale] } : {}),
  });
  // Nothing translated yet: keep the empty page out of search results.
  const isEmpty = locale === "en" && (await getAllPosts(locale)).length === 0;
  return isEmpty ? { ...metadata, robots: { index: false, follow: true } } : metadata;
}

export async function BlogPage({ locale, searchParams }: BlogPageProps) {
  const { tag } = await searchParams;
  const currentTag = tag?.trim();
  const text = TEXT[locale];

  let posts = await getAllPosts(locale);
  const allTags = Array.from(
    new Set(posts.flatMap((p) => p.tags || []))
  ).sort();

  if (currentTag) {
    posts = posts.filter(
      (p) => p.tags && p.tags.includes(currentTag)
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-12 text-center">
          <p className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-widest mb-2">
            Writing
          </p>
          <h1 className="text-4xl font-semibold text-[var(--text)] tracking-tight mb-4">
            Developer Feed
          </h1>
          <p className="text-[var(--text-muted)] max-w-xl mx-auto">
            {text.intro}
          </p>
        </div>

        {/* Tag Filters */}
        {allTags.length > 0 && (
          <TagFilter locale={locale} allTags={allTags} currentTag={currentTag} />
        )}

        {/* Grid */}
        {posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {posts.map((post, index) => (
              <ArticleCard key={post.slug} locale={locale} post={post} priority={index < 2} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 clean-card">
            <p className="text-[var(--text-muted)] text-sm">
              {text.empty}
            </p>
            {locale === "en" && (
              <Link href={localePath("id", "/blog")} className="btn-secondary mt-6 inline-flex">
                Read the Indonesian articles
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
