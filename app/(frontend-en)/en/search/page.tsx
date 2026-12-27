import { SearchPage, searchMetadata } from "@/components/pages/search";

type Props = PageProps<"/en/search">;

export const generateMetadata = ({ searchParams }: Props) =>
  searchMetadata({ locale: "en", searchParams });

export default function Page({ searchParams }: Props) {
  return <SearchPage locale="en" searchParams={searchParams} />;
}
