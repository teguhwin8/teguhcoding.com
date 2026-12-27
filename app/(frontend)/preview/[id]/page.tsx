import type { Metadata } from "next";
import { PreviewPage } from "@/components/pages/preview";

export const metadata: Metadata = {
  title: "Pratinjau artikel",
  robots: { index: false, follow: false },
};

export default async function Page({ params }: PageProps<"/preview/[id]">) {
  return <PreviewPage locale="id" id={(await params).id} />;
}
