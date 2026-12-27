import { Metadata } from "next";
import { Search } from "lucide-react";
import { searchPosts, type PostSummary } from "@/lib/cms";
import ArticleCard from "@/components/article-card";
import { localePath, type Locale } from "@/lib/i18n";

interface SearchPageProps {
  locale: Locale;
  searchParams: Promise<{ q?: string }>;
}

const TEXT = {
  id: {
    title: "Cari Artikel",
    resultsTitle: (q: string) => `Hasil pencarian "${q}"`,
    description: "Cari artikel tentang web development, programming, dan teknologi.",
    found: (count: number, q: string) => `${count} hasil untuk "${q}"`,
    notFound: (q: string) => `Tidak ada hasil untuk "${q}"`,
    hint: "Masukkan kata kunci untuk mencari artikel.",
    placeholder: "Cari artikel...",
    submit: "Cari",
    results: "Hasil pencarian",
    empty: "Tidak ada artikel yang cocok.",
    emptyHint: "Coba gunakan kata kunci yang berbeda.",
  },
  en: {
    title: "Search Articles",
    resultsTitle: (q: string) => `Search results for "${q}"`,
    description: "Search articles on web development, programming, and technology.",
    found: (count: number, q: string) => `${count} ${count === 1 ? "result" : "results"} for "${q}"`,
    notFound: (q: string) => `No results for "${q}"`,
    hint: "Enter a keyword to search the articles.",
    placeholder: "Search articles...",
    submit: "Search",
    results: "Search results",
    empty: "No matching articles.",
    emptyHint: "Try a different keyword.",
  },
};

export async function searchMetadata({ locale, searchParams }: SearchPageProps): Promise<Metadata> {
  const { q } = await searchParams;
  const text = TEXT[locale];
  return {
    title: q ? text.resultsTitle(q) : text.title,
    description: text.description,
    robots: { index: false, follow: true },
  };
}

export async function SearchPage({ locale, searchParams }: SearchPageProps) {
  const { q } = await searchParams;
  const text = TEXT[locale];
  const query = q?.trim() ?? "";

  let posts: PostSummary[] = [];
  if (query) {
    try {
      posts = await searchPosts(locale, query);
    } catch {
      posts = [];
    }
  }

  return (
    <div className="min-h-screen pt-24 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-semibold text-[var(--text)] tracking-tight mb-3">
            {text.title}
          </h1>
          {query ? (
            <p className="text-[var(--text-muted)]">
              {posts.length > 0 ? text.found(posts.length, query) : text.notFound(query)}
            </p>
          ) : (
            <p className="text-[var(--text-muted)]">
              {text.hint}
            </p>
          )}
        </div>

        {/* Search form */}
        <form
          method="GET"
          action={localePath(locale, "/search")}
          className="mb-12 max-w-xl mx-auto"
        >
          <div className="flex gap-2">
            <input
              type="text"
              name="q"
              defaultValue={query}
              placeholder={text.placeholder}
              autoFocus
              className="form-input flex-1"
            />
            <button type="submit" className="btn-primary">
              <Search size={15} />
              {text.submit}
            </button>
          </div>
        </form>

        {/* Results */}
        {query && posts.length > 0 && (
          <section aria-label={text.results}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {posts.map((post, index) => (
                <ArticleCard key={post.slug} locale={locale} post={post} priority={index < 2} />
              ))}
            </div>
          </section>
        )}

        {query && posts.length === 0 && (
          <div className="text-center py-20 clean-card max-w-xl mx-auto">
            <Search size={40} className="mx-auto mb-4 text-[var(--text-subtle)]" />
            <p className="text-sm text-[var(--text-muted)]">
              {text.empty}
            </p>
            <p className="text-xs text-[var(--text-subtle)] mt-1">
              {text.emptyHint}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
