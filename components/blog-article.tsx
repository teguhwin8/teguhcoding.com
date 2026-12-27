import { Calendar, ArrowLeft, ExternalLink } from "lucide-react";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import { getAllPosts, getPostLocales, type BlogPost } from "@/lib/cms";
import { LANGUAGE_TAG, formatDate, localePath, type Locale } from "@/lib/i18n";
import ArticleCard from "@/components/article-card";
import { CoverImage } from "@/components/cover-image";
import { SectionHeading } from "@/components/section-heading";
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
    back: "Semua artikel",
    updated: "Diperbarui",
    readingTime: "menit baca",
    source: "Sumber utama:",
    curated: "Ditulis ulang dan dikurasi oleh Teguh Widodo.",
    watch: "Tonton video sumber",
    read: "Baca artikel sumber",
    watchNote: "Anda akan diarahkan ke video asli di YouTube.",
    readNote: "Anda akan diarahkan ke sumber asli artikel ini.",
    related: "Artikel terkait",
    otherLanguage: "Read in English",
  },
  en: {
    back: "All articles",
    updated: "Updated",
    readingTime: "min read",
    source: "Main source:",
    curated: "Rewritten and curated by Teguh Widodo.",
    watch: "Watch the source video",
    read: "Read the source article",
    watchNote: "You will be taken to the original video on YouTube.",
    readNote: "You will be taken to the original source of this article.",
    related: "Related articles",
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
    <div className="page page-top">
      <div
        className={
          hasToc
            ? "mx-auto max-w-text xl:mx-0 xl:grid xl:max-w-none xl:grid-cols-[minmax(0,var(--text-width))_16rem] xl:justify-between xl:gap-12"
            : "mx-auto max-w-text"
        }
      >
        <div className="min-w-0">
          {/* Back */}
          {!otherLocale && <UntranslatedPage path="/blog" />}
          <Link
            href={localePath(locale, "/blog")}
            className="link-action mb-8"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            {text.back}
          </Link>

          <article>
            <JsonLd data={articleJsonLd} />
            {/* Header */}
            <header className="mb-8">
              {post.tags && post.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {post.tags.map((tag, i) => (
                    <Link
                      key={i}
                      href={localePath(locale, `/blog?tag=${encodeURIComponent(tag)}`)}
                      className="tag"
                    >
                      {tag}
                    </Link>
                  ))}
                </div>
              )}

              <h1 className="t-h1 mb-4">
                {post.title}
              </h1>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 t-small text-ink-muted">
                <span className="flex items-center gap-1.5">
                  <Calendar size={16} aria-hidden="true" />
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
                    className="link-inline"
                  >
                    {text.otherLanguage}
                  </Link>
                )}
              </div>
              {sourceDomain && (
                <p className="t-small mt-2 text-ink-muted">
                  {text.source}{" "}
                  <a
                    href={finalSourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-inline"
                  >
                    {sourceDomain}
                  </a>
                  . {text.curated}
                </p>
              )}
            </header>

            {/* Cover image */}
            <div className="mb-10 overflow-hidden rounded-lg">
              <CoverImage
                src={post.cover_image}
                alt={post.title}
                title={post.title}
                tags={post.tags}
                sizes="(min-width: 768px) 720px, 100vw"
                priority
              />
            </div>

            {/* Content */}
            <div className="prose mb-12 max-w-none">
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
              <div className="border-t border-line pt-8">
                <a
                  href={finalSourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  {isVideo ? text.watch : text.read}
                  <ExternalLink size={18} aria-hidden="true" />
                </a>
                <p className="t-meta mt-3 text-ink-subtle">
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
        <section className="mt-14 border-t border-line pt-14 md:mt-24 md:pt-24">
          <SectionHeading title={text.related} />
          <div className="grid gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
            {relatedPosts.map((relatedPost) => (
              <ArticleCard key={relatedPost.slug} locale={locale} post={relatedPost} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
