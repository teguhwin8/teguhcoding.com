import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook,
  PayloadRequest,
} from "payload";
import { revalidateTag } from "next/cache";
import { isAutosave } from "../autosave";

export type CmsTag = "posts" | "projects" | "services";

function expire(tag: CmsTag, req: PayloadRequest) {
  // Scripts such as cms/import.ts run outside Next.js, where there is no cache to clear.
  if (req.context.skipRevalidate || isAutosave(req)) return;
  revalidateTag(tag, { expire: 0 });
}

export const revalidateAfterChange =
  (tag: CmsTag): CollectionAfterChangeHook =>
  ({ doc, operation, req }) => {
    // The dashboard creates an empty draft as soon as "Buat Baru" opens, while the page is still
    // rendering. Next.js forbids clearing the cache there, and a new draft is not public anyway.
    if (operation === "create" && doc._status === "draft") return doc;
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
