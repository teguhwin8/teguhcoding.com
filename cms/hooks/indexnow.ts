import type { CollectionAfterChangeHook } from "payload";
import { after } from "next/server";
import type { Post } from "@/payload-types";
import { SITE_URL } from "@/lib/seo";

const HOST = new URL(SITE_URL).host;
// Same key as public/13e76b6acb5649bb8864bcefd0510b39.txt. It is public by design.
const KEY = "13e76b6acb5649bb8864bcefd0510b39";

/** Tells IndexNow search engines about a post that was just published or updated. */
export const submitToIndexNow: CollectionAfterChangeHook<Post> = ({ doc, req }) => {
  const isLive =
    doc._status === "published" && new Date(doc.publishedAt).getTime() <= Date.now();
  if (process.env.VERCEL_ENV !== "production" || req.context.skipRevalidate || !isLive) return doc;

  after(async () => {
    try {
      const response = await fetch("https://api.indexnow.org/indexnow", {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify({
          host: HOST,
          key: KEY,
          keyLocation: `${SITE_URL}/${KEY}.txt`,
          urlList: [`${SITE_URL}/blog/${doc.slug}`, `${SITE_URL}/blog`],
        }),
        signal: AbortSignal.timeout(10_000),
      });
      if (!response.ok) console.error(`[indexnow] status=${response.status}`);
    } catch (error) {
      console.error("[indexnow] request failed", error);
    }
  });
  return doc;
};
