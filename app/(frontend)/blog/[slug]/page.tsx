import { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogArticle from "@/components/blog-article";
import { getAllPosts, getPostBySlug } from "@/lib/cms";
import { pageMetadata, toDescription } from "@/lib/seo";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return { title: "Post Not Found" };
  }

  const description = toDescription(post.content);

  return pageMetadata({
    title: post.title,
    description,
    path: `/blog/${slug}`,
    type: "article",
    publishedTime: post.date,
    image: post.cover_image || undefined,
  });
}

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export const dynamic = "force-static";

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return <BlogArticle post={post} />;
}
