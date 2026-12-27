import { ExperiencePage, experienceMetadata } from "@/components/pages/experience";

export const metadata = experienceMetadata("en");

export default function Page() {
  return <ExperiencePage locale="en" />;
}
