import { HomePage, homeMetadata } from "@/components/pages/home";

export const revalidate = 60;
export const dynamic = "force-static";
export const metadata = homeMetadata("en");

export default function Page() {
  return <HomePage locale="en" />;
}
