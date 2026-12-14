import { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { getAllPosts } from "@/lib/markdown";
import ArticleCard from "@/components/article-card";
import TagFilter from "@/components/tag-filter";

interface BlogPageProps {
  searchParams: Promise<{ tag?: string }>;
}

export async function generateMetadata({
  searchParams,
}: BlogPageProps): Promise<Metadata> {
  const { tag } = await searchParams;
  const currentTag = tag?.trim();

  const title = currentTag ? `Topik: ${currentTag} - Blog` : "Developer Feed";

  return pageMetadata({
    title,
    description:
      "Kumpulan artikel, tutorial, dan berita teknologi terbaru hasil kurasi.",
    path: currentTag ? `/blog?tag=${encodeURIComponent(currentTag)}` : "/blog",
  });
}

export const dynamic = "force-dynamic";

export default async function Blog({ searchParams }: BlogPageProps) {
  const { tag } = await searchParams;
  const currentTag = tag?.trim();

  let posts = await getAllPosts();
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
            Kumpulan artikel dan wawasan seputar web development, AI, dan
            teknologi.
          </p>
        </div>

        {/* Tag Filters */}
        {allTags.length > 0 && (
          <TagFilter allTags={allTags} currentTag={currentTag} />
        )}

        {/* Grid */}
        {posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {posts.map((post, index) => (
              <ArticleCard key={post.slug} post={post} priority={index < 2} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 clean-card">
            <p className="text-[var(--text-muted)] text-sm">
              Belum ada artikel di topik ini.
            </p>
          </div>
        )}

        {/* Market Backlink publisher badge */}
        <div className="mx-auto mt-16 w-full max-w-[220px]">
          <a href="https://marketbacklink.com/">
            {/* eslint-disable-next-line @next/next/no-img-element -- external verification badge; keep the original src untouched */}
            <img decoding="async" title="Market Backlink" src="https://marketbacklink.com/images/Badge_Verified_MarketBacklink-768.webp" alt="Market Backlink" width="100%" height="auto" />
          </a>
        </div>
      </div>
    </div>
  );
}
