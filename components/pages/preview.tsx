import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { getPayload } from "payload";
import config from "@payload-config";
import BlogArticle from "@/components/blog-article";
import { LivePreviewRefresh } from "@/components/live-preview-refresh";
import { getPostPreview } from "@/lib/cms";
import type { Locale } from "@/lib/i18n";

/** The latest draft of a post, exactly as the site shows it. Used by the dashboard's preview. */
export async function PreviewPage({ locale, id }: { locale: Locale; id: string }) {
  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers: await headers() });
  if (!user) notFound();

  const post = await getPostPreview(locale, id);
  if (!post) notFound();

  return (
    <>
      <LivePreviewRefresh />
      <p className="fixed bottom-4 left-4 z-50 rounded-lg bg-black px-3 py-2 text-xs text-white">
        Pratinjau: versi terakhir yang disimpan, termasuk draft
      </p>
      {post.content ? (
        <BlogArticle locale={locale} post={post} />
      ) : (
        <p className="mx-auto min-h-screen max-w-3xl px-6 pt-32 text-[var(--text-muted)]">
          {locale === "en"
            ? "Belum ada terjemahan Inggris. Isi artikel yang kamu tulis akan muncul di sini."
            : "Isi artikel yang kamu tulis akan muncul di sini."}
        </p>
      )}
    </>
  );
}
