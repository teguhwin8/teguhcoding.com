import { BlogPostPage, blogPostMetadata } from "@/components/pages/blog-post";
import { getAllPosts } from "@/lib/cms";

export const dynamic = "force-static";

type Props = PageProps<"/en/blog/[slug]">;

export async function generateStaticParams() {
  return (await getAllPosts("en")).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  return blogPostMetadata({ locale: "en", slug: (await params).slug });
}

export default async function Page({ params }: Props) {
  return <BlogPostPage locale="en" slug={(await params).slug} />;
}
