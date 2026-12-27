import { ProjectDetailPage, projectMetadata } from "@/components/pages/project-detail";
import { getProjects } from "@/lib/cms";

type Props = PageProps<"/en/projects/[slug]">;

export async function generateStaticParams() {
  return (await getProjects("en")).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  return projectMetadata({ locale: "en", slug: (await params).slug });
}

export default async function Page({ params }: Props) {
  return <ProjectDetailPage locale="en" slug={(await params).slug} />;
}
