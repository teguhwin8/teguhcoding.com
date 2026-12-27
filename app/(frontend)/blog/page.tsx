import { BlogPage, blogMetadata } from "@/components/pages/blog";

export const dynamic = "force-dynamic";

type Props = PageProps<"/blog">;

export const generateMetadata = ({ searchParams }: Props) =>
  blogMetadata({ locale: "id", searchParams });

export default function Page({ searchParams }: Props) {
  return <BlogPage locale="id" searchParams={searchParams} />;
}
