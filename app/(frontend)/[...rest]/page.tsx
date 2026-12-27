import { notFound } from "next/navigation";

// The site and the admin have separate root layouts, so Next.js has no shared one to render
// unknown URLs in. This catch-all sends them to app/(frontend)/not-found.tsx.
export default function UnknownPage() {
  notFound();
}
