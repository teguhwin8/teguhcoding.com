import { ServicesPage, servicesMetadata } from "@/components/pages/services";

export const generateMetadata = () => servicesMetadata("id");

export default function Page() {
  return <ServicesPage locale="id" />;
}
