import { ContactPage, contactMetadata } from "@/components/pages/contact";

export const metadata = contactMetadata("id");

export default function Page() {
  return <ContactPage locale="id" />;
}
