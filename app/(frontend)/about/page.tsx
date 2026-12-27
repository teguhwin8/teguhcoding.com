import { AboutPage, aboutMetadata } from "@/components/pages/about";

export const metadata = aboutMetadata("id");

export default function Page() {
  return <AboutPage locale="id" />;
}
