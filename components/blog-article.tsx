import Image from "next/image";
import { Calendar, ArrowLeft, ExternalLink } from "lucide-react";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import { getAllPosts, getPostLocales, type BlogPost } from "@/lib/cms";
import { LANGUAGE_TAG, formatDate, localePath, type Locale } from "@/lib/i18n";
import ArticleCard from "@/components/article-card";
import TableOfContents from "@/components/table-of-contents";
import { JsonLd } from "@/components/json-ld";
import AiAutomationCta from "@/components/ai-automation-cta";
import { UntranslatedPage } from "@/components/locale-switcher";
import {
  DEFAULT_OG_IMAGE,
  PERSON,
  SITE_URL,
  absoluteUrl,
  extractFaq,
  sourceHost,
  toDescription,
} from "@/lib/seo";

const TEXT = {
  id: {
    back: "Kembali ke Feed",
    updated: "Diperbarui",
    readingTime: "menit baca",
    source: "Sumber utama:",
    curated: "Ditulis ulang dan dikurasi oleh Teguh Widodo.",
    watch: "Tonton Video Sumber",
    read: "Baca Artikel Selengkapnya",
    watchNote: "Anda akan diarahkan ke video asli di YouTube.",
    readNote: "Anda akan diarahkan ke sumber asli artikel ini.",
    related: "Artikel Terkait",
    otherLanguage: "Read in English",
  },
  en: {
    back: "Back to Feed",
    updated: "Updated",
    readingTime: "min read",
    source: "Main source:",
    curated: "Rewritten and curated by Teguh Widodo.",
    watch: "Watch the Source Video",
    read: "Read the Full Article",
    watchNote: "You will be taken to the original video on YouTube.",
    readNote: "You will be taken to the original source of this article.",
    related: "Related Articles",
    otherLanguage: "Baca dalam Bahasa Indonesia",
  },
};

/** A full article page. Shared by the public page and the admin preview. */
export default async function BlogArticle({ locale, post }: { locale: Locale; post: BlogPost }) {
  const text = TEXT[locale];
  const dateStr = formatDate(locale, post.date);
  const postPath = `/blog/${post.slug}`;
  const otherLocale = (await getPostLocales(post.slug)).find((item) => item !== locale);

  const postUrl = absoluteUrl(localePath(locale, postPath));
  const sourceDomain = sourceHost(post.source_url);
  const faq = extractFaq(post.content);
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${postUrl}#article`,
        headline: post.title,
        description: toDescription(post.content),
        image: absoluteUrl(post.cover_image || DEFAULT_OG_IMAGE),
        datePublished: post.date,
        dateModified: post.updated || post.date,
        inLanguage: LANGUAGE_TAG[locale],
        keywords: post.tags?.join(", "),
        mainEntityOfPage: postUrl,
        ...(sourceDomain ? { isBasedOn: post.source_url } : {}),
        url: postUrl,
        author: { "@id": PERSON["@id"], "@type": "Person", name: PERSON.name, url: SITE_URL },
        publisher: { "@id": PERSON["@id"], "@type": "Person", name: PERSON.name, url: SITE_URL },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl(localePath(locale, "/")) },
          { "@type": "ListItem", position: 2, name: "Blog", item: absoluteUrl(localePath(locale, "/blog")) },
          { "@type": "ListItem", position: 3, name: post.title, item: postUrl },
        ],
      },
      ...(faq.length > 0
        ? [
            {
              "@type": "FAQPage",
              mainEntity: faq.map((item) => ({
                "@type": "Question",
                name: item.question,
                acceptedAnswer: { "@type": "Answer", text: item.answer },
              })),
            },
          ]
        : []),
    ],
  };
  const updatedStr = post.updated ? formatDate(locale, post.updated) : null;

  const allPosts = await getAllPosts(locale);
  const relatedPosts = allPosts
    .filter((p) => p.slug !== post.slug)
    .filter(
      (p) =>
        p.tags && post.tags && p.tags.some((tag) => post.tags!.includes(tag))
    )
    .slice(0, 3);

  let finalSourceUrl = post.source_url;
  try {
    const urlObj = new URL(post.source_url);
    urlObj.searchParams.set("ref", "teguhcoding.com");
    finalSourceUrl = urlObj.toString();
  } catch {
    finalSourceUrl = post.source_url.includes("?")
      ? `${post.source_url}&ref=teguhcoding.com`
      : `${post.source_url}?ref=teguhcoding.com`;
  }

  const isVideo =
    post.source_url.includes("youtube.com") ||
    post.source_url.includes("youtu.be");

  const hasToc = /^#{2,3}\s+.+$/m.test(post.content);

  const showAiCta = Boolean(
    post.tags &&
      post.tags.some((tag) => {
        const t = tag.toLowerCase();
        return (
          t.includes("ai") ||
          t.includes("agent") ||
          t.includes("tool") ||
          t.includes("otomasi") ||
          t.includes("docker") ||
          t.includes("vps") ||
          t.includes("bot") ||
          t.includes("server")
        );
      })
  );

  return (
    <div className="min-h-screen pt-24 pb-20 px-6">
      <div
        className={
          hasToc
            ? "max-w-3xl mx-auto xl:max-w-none xl:grid xl:grid-cols-[minmax(0,48rem)_15rem] xl:justify-center xl:gap-12"
            : "max-w-3xl mx-auto"
        }
      >
        <div className="min-w-0">
          {/* Back */}
          {!otherLocale && <UntranslatedPage path="/blog" />}
          <Link
            href={localePath(locale, "/blog")}
            className="inline-flex items-center gap-2 text-sm text-[var(--text-muted)] hover:text-[var(--text)] transition-colors mb-8"
          >
            <ArrowLeft size={15} />
            {text.back}
          </Link>

          <article>
            <JsonLd data={articleJsonLd} />
            {/* Cover image */}
            {post.cover_image && (
              <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden border border-[var(--border)] mb-8">
                <Image
                  src={post.cover_image}
                  alt={post.title}
                  fill
                  sizes="(min-width: 768px) 768px, 100vw"
                  className="object-cover"
                  priority
                />
              </div>
            )}

            {/* Header */}
            <header className="mb-8">
              {post.tags && post.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-5">
                  {post.tags.map((tag, i) => (
                    <Link
                      key={i}
                      href={localePath(locale, `/blog?tag=${encodeURIComponent(tag)}`)}
                      className="tag-pill"
                    >
                      {tag}
                    </Link>
                  ))}
                </div>
              )}

              <h1 className="text-3xl md:text-4xl font-semibold text-[var(--text)] tracking-tight leading-tight mb-5">
                {post.title}
              </h1>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[var(--text-muted)]">
                <span className="flex items-center gap-1.5">
                  <Calendar size={14} />
                  <time dateTime={post.date}>{dateStr}</time>
                </span>
                {updatedStr && updatedStr !== dateStr && (
                  <span>
                    {text.updated} <time dateTime={post.updated}>{updatedStr}</time>
                  </span>
                )}
                <span>
                  {post.readingTime} {text.readingTime}
                </span>
                {otherLocale && (
                  <Link
                    href={localePath(otherLocale, postPath)}
                    hrefLang={otherLocale}
                    lang={otherLocale}
                    className="underline underline-offset-2 hover:text-[var(--text)]"
                  >
                    {text.otherLanguage}
                  </Link>
                )}
              </div>
              {sourceDomain && (
                <p className="mt-3 text-sm text-[var(--text-muted)]">
                  {text.source}{" "}
                  <a
                    href={finalSourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-2 hover:text-[var(--text)]"
                  >
                    {sourceDomain}
                  </a>
                  . {text.curated}
                </p>
              )}
            </header>

            {/* Content */}
            <div className="prose prose-gray max-w-none mb-10">
              <ReactMarkdown 
                remarkPlugins={[remarkGfm]}
                rehypePlugins={[rehypeSlug, rehypeAutolinkHeadings]}
              >
                {post.content}
              </ReactMarkdown>
            </div>

            {/* AI Automation Affiliate CTA */}
            {showAiCta && <AiAutomationCta locale={locale} />}

            {/* CTA */}
            {sourceDomain && (
              <div className="pt-8 border-t border-[var(--border)] text-center">
                <a
                  href={finalSourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-flex"
                >
                  {isVideo ? text.watch : text.read}
                  <ExternalLink size={15} />
                </a>
                <p className="mt-3 text-xs text-[var(--text-subtle)]">
                  {isVideo ? text.watchNote : text.readNote}
                </p>
              </div>
            )}
          </article>
        </div>

        {/* Table of Contents */}
        <TableOfContents locale={locale} content={post.content} />
      </div>

      {/* Related posts */}
      {relatedPosts.length > 0 && (
        <div className="max-w-6xl mx-auto px-6 mt-16 pt-16 border-t border-[var(--border)]">
          <h2 className="text-xl font-semibold text-[var(--text)] mb-8">
            {text.related}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {relatedPosts.map((relatedPost) => (
              <ArticleCard key={relatedPost.slug} locale={locale} post={relatedPost} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
