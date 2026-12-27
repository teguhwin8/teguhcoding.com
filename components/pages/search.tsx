import { Metadata } from "next";
import { Search } from "lucide-react";
import { searchPosts, type PostSummary } from "@/lib/cms";
import ArticleCard from "@/components/article-card";
import { PageHeader } from "@/components/page-header";
import { localePath, type Locale } from "@/lib/i18n";

interface SearchPageProps {
  locale: Locale;
  searchParams: Promise<{ q?: string }>;
}

const TEXT = {
  id: {
    title: "Cari artikel",
    resultsTitle: (q: string) => `Hasil pencarian "${q}"`,
    description: "Cari artikel tentang web development, programming, dan teknologi.",
    found: (count: number, q: string) => `${count} hasil untuk "${q}"`,
    notFound: (q: string) => `Tidak ada hasil untuk "${q}"`,
    hint: "Masukkan kata kunci untuk mencari artikel.",
    placeholder: "Cari artikel...",
    submit: "Cari",
    emptyHint: "Coba gunakan kata kunci yang berbeda.",
  },
  en: {
    title: "Search articles",
    resultsTitle: (q: string) => `Search results for "${q}"`,
    description: "Search articles on web development, programming, and technology.",
    found: (count: number, q: string) => `${count} ${count === 1 ? "result" : "results"} for "${q}"`,
    notFound: (q: string) => `No results for "${q}"`,
    hint: "Enter a keyword to search the articles.",
    placeholder: "Search articles...",
    submit: "Search",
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
    <div className="page page-top min-h-[70vh]">
      <PageHeader title={text.title}>
        <p>{!query ? text.hint : posts.length > 0 ? text.found(posts.length, query) : text.notFound(query)}</p>
        {query && posts.length === 0 && <p className="t-small">{text.emptyHint}</p>}
      </PageHeader>

      <form method="GET" action={localePath(locale, "/search")} className="mb-12 flex max-w-text gap-3">
        <input
          type="search"
          name="q"
          defaultValue={query}
          placeholder={text.placeholder}
          aria-label={text.title}
          autoFocus
          className="form-input flex-1"
        />
        <button type="submit" className="btn-primary">
          <Search size={18} aria-hidden="true" />
          {text.submit}
        </button>
      </form>

      {posts.length > 0 && (
        <div className="grid gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {posts.map((post, index) => (
            <ArticleCard key={post.slug} locale={locale} post={post} heading="h2" priority={index < 2} />
          ))}
        </div>
      )}
    </div>
  );
}
