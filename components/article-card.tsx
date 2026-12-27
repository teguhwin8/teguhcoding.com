import Link from "next/link";
import { CoverImage } from "@/components/cover-image";
import type { PostSummary } from "@/lib/cms";
import { formatDate, localePath, type Locale } from "@/lib/i18n";

interface ArticleCardProps {
  locale: Locale;
  post: PostSummary;
  priority?: boolean;
  /** Heading level that fits the page: h3 inside a section, h2 directly under the page title. */
  heading?: "h2" | "h3";
}

export default function ArticleCard({
  locale,
  post,
  priority = false,
  heading: Heading = "h3",
}: ArticleCardProps) {
  const dateStr = formatDate(locale, post.date, "short");
  const postPath = localePath(locale, `/blog/${post.slug}`);

  return (
    <article className="card card-link relative flex h-full flex-col">
      <CoverImage
        src={post.cover_image}
        alt=""
        title={post.title}
        tags={post.tags}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        priority={priority}
      />

      <div className="flex flex-grow flex-col gap-3 p-6">
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {post.tags.slice(0, 3).map((tag) => (
              // Di atas link judul, yang menutupi seluruh kartu.
              <Link
                key={tag}
                href={localePath(locale, `/blog?tag=${encodeURIComponent(tag)}`)}
                className="tag relative z-10"
              >
                {tag}
              </Link>
            ))}
          </div>
        )}

        <Heading className="card-title t-h3 line-clamp-2 transition-colors">
          <Link href={postPath} className="after:absolute after:inset-0 after:rounded-lg">
            {post.title}
          </Link>
        </Heading>

        <p className="t-small line-clamp-2 text-ink-muted">{post.excerpt}</p>

        <p className="t-meta mt-auto text-ink-subtle">
          {dateStr} · {post.readingTime} {locale === "id" ? "mnt baca" : "min read"}
        </p>
      </div>
    </article>
  );
}
