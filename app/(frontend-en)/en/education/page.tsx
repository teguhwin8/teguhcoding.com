import { EducationPage, educationMetadata } from "@/components/pages/education";

export const metadata = educationMetadata("en");

export default function Page() {
  return <EducationPage locale="en" />;
}
