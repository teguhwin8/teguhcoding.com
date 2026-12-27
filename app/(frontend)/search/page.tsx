import { SearchPage, searchMetadata } from "@/components/pages/search";

type Props = PageProps<"/search">;

export const generateMetadata = ({ searchParams }: Props) =>
  searchMetadata({ locale: "id", searchParams });

export default function Page({ searchParams }: Props) {
  return <SearchPage locale="id" searchParams={searchParams} />;
}
