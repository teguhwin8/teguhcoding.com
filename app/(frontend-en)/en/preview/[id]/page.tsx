import type { Metadata } from "next";
import { PreviewPage } from "@/components/pages/preview";

export const metadata: Metadata = {
  title: "Pratinjau artikel",
  robots: { index: false, follow: false },
};

export default async function Page({ params }: PageProps<"/en/preview/[id]">) {
  return <PreviewPage locale="en" id={(await params).id} />;
}
