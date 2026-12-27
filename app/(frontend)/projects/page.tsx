import { ProjectsPage, projectsMetadata } from "@/components/pages/projects";

export const metadata = projectsMetadata("id");

export default function Page() {
  return <ProjectsPage locale="id" />;
}
