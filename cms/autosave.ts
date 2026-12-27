import type { PayloadRequest } from "payload";

/** True for the dashboard's automatic saves. They only ever touch the draft, never the live text. */
export const isAutosave = (req: PayloadRequest): boolean => String(req.query?.autosave) === "true";
