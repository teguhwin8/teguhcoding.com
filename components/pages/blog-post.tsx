import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogArticle from "@/components/blog-article";
import { getPostBySlug, getPostLocales } from "@/lib/cms";
import type { Locale } from "@/lib/i18n";
import { pageMetadata, toDescription } from "@/lib/seo";

interface BlogPostProps {
  locale: Locale;
  slug: string;
}

export async function blogPostMetadata({ locale, slug }: BlogPostProps): Promise<Metadata> {
  const post = await getPostBySlug(locale, slug);
  if (!post) return { title: "Post Not Found" };

  return pageMetadata({
    locale,
    locales: await getPostLocales(slug),
    title: post.title,
    description: toDescription(post.content),
    path: `/blog/${slug}`,
    type: "article",
    publishedTime: post.date,
    image: post.cover_image || undefined,
  });
}

export async function BlogPostPage({ locale, slug }: BlogPostProps) {
  const post = await getPostBySlug(locale, slug);
  if (!post) notFound();
  return <BlogArticle locale={locale} post={post} />;
}
