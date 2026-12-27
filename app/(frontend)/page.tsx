import { HomePage, homeMetadata } from "@/components/pages/home";

export const revalidate = 60;
export const dynamic = "force-static";
export const metadata = homeMetadata("id");

export default function Page() {
  return <HomePage locale="id" />;
}
