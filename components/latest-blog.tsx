import ArticleCard from "@/components/article-card";
import { SectionHeading } from "@/components/section-heading";
import type { PostSummary } from "@/lib/cms";
import { localePath, type Locale } from "@/lib/i18n";

interface LatestBlogProps {
  locale: Locale;
  posts: PostSummary[];
}

const TEXT = {
  id: { heading: "Artikel terbaru", all: "Semua artikel", empty: "Belum ada artikel." },
  en: { heading: "Latest articles", all: "All articles", empty: "" },
};

export function LatestBlog({ locale, posts }: LatestBlogProps) {
  // Nothing translated yet: leave the section out instead of showing it empty.
  if (locale === "en" && posts.length === 0) return null;
  const text = TEXT[locale];

  return (
    <section className="section">
      <div className="page">
        <SectionHeading
          title={text.heading}
          link={posts.length > 0 ? { href: localePath(locale, "/blog"), label: text.all } : undefined}
        />
        {posts.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
            {posts.slice(0, 6).map((post) => (
              <ArticleCard key={post.slug} locale={locale} post={post} />
            ))}
          </div>
        ) : (
          <p className="text-ink-muted">{text.empty}</p>
        )}
      </div>
    </section>
  );
}
