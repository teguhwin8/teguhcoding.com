import { ProjectDetailPage, projectMetadata } from "@/components/pages/project-detail";
import { getProjects } from "@/lib/cms";

type Props = PageProps<"/projects/[slug]">;

export async function generateStaticParams() {
  return (await getProjects("id")).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  return projectMetadata({ locale: "id", slug: (await params).slug });
}

export default async function Page({ params }: Props) {
  return <ProjectDetailPage locale="id" slug={(await params).slug} />;
}
