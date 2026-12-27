import { EducationPage, educationMetadata } from "@/components/pages/education";

export const metadata = educationMetadata("id");

export default function Page() {
  return <EducationPage locale="id" />;
}
