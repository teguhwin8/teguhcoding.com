import { ExperiencePage, experienceMetadata } from "@/components/pages/experience";

export const metadata = experienceMetadata("id");

export default function Page() {
  return <ExperiencePage locale="id" />;
}
