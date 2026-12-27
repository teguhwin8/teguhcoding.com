import { notFound } from "next/navigation";

// Sends unknown English URLs to app/(frontend-en)/not-found.tsx.
export default function UnknownPage() {
  notFound();
}
