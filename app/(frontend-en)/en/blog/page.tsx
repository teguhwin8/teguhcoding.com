import { BlogPage, blogMetadata } from "@/components/pages/blog";

export const dynamic = "force-dynamic";

type Props = PageProps<"/en/blog">;

export const generateMetadata = ({ searchParams }: Props) =>
  blogMetadata({ locale: "en", searchParams });

export default function Page({ searchParams }: Props) {
  return <BlogPage locale="en" searchParams={searchParams} />;
}
