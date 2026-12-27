import { SiteLayout, siteMetadata } from "@/components/site-layout";

export const metadata = siteMetadata("id");

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <SiteLayout locale="id">{children}</SiteLayout>;
}
