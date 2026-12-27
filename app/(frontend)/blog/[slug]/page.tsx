import { BlogPostPage, blogPostMetadata } from "@/components/pages/blog-post";
import { getAllPosts } from "@/lib/cms";

export const dynamic = "force-static";

type Props = PageProps<"/blog/[slug]">;

export async function generateStaticParams() {
  return (await getAllPosts("id")).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  return blogPostMetadata({ locale: "id", slug: (await params).slug });
}

export default async function Page({ params }: Props) {
  return <BlogPostPage locale="id" slug={(await params).slug} />;
}
