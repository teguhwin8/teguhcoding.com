"use client";

import { useRouter } from "next/navigation";
import { useSyncExternalStore } from "react";
import { RefreshRouteOnSave } from "@payloadcms/live-preview-react";

const noSubscription = () => () => {};

/** Reloads the preview whenever the dashboard saves, including automatic draft saves. */
export function LivePreviewRefresh() {
  const router = useRouter();
  // The dashboard runs on the same address as the site, whichever that is.
  const origin = useSyncExternalStore(noSubscription, () => window.location.origin, () => null);
  return origin ? <RefreshRouteOnSave refresh={router.refresh} serverURL={origin} /> : null;
}
