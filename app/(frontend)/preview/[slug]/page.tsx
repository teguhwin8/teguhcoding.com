import { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { getPayload } from "payload";
import config from "@payload-config";
import BlogArticle from "@/components/blog-article";
import { getPostPreview } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Pratinjau artikel",
  robots: { index: false, follow: false },
};

/** Shows the latest draft of a post. Opened by the preview button in the admin. */
export default async function PreviewPage({ params }: { params: Promise<{ slug: string }> }) {
  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers: await headers() });
  if (!user) notFound();

  const post = await getPostPreview((await params).slug);
  if (!post) notFound();

  return (
    <>
      <p className="fixed bottom-4 left-4 z-50 rounded-lg bg-black px-3 py-2 text-xs text-white">
        Pratinjau: versi terakhir yang disimpan, termasuk draft
      </p>
      <BlogArticle post={post} />
    </>
  );
}
