import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook,
  PayloadRequest,
} from "payload";
import { revalidateTag } from "next/cache";

export type CmsTag = "posts" | "projects" | "services";

function expire(tag: CmsTag, req: PayloadRequest) {
  // Scripts such as cms/import.ts run outside Next.js, where there is no cache to clear.
  if (req.context.skipRevalidate) return;
  revalidateTag(tag, { expire: 0 });
}

export const revalidateAfterChange =
  (tag: CmsTag): CollectionAfterChangeHook =>
  ({ doc, req }) => {
    expire(tag, req);
    return doc;
  };

export const revalidateAfterDelete =
  (tag: CmsTag): CollectionAfterDeleteHook =>
  ({ doc, req }) => {
    expire(tag, req);
    return doc;
  };

export const revalidateGlobal =
  (tag: CmsTag): GlobalAfterChangeHook =>
  ({ doc, req }) => {
    expire(tag, req);
    return doc;
  };
