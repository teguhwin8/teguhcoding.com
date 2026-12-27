import { ServicesPage, servicesMetadata } from "@/components/pages/services";

export const generateMetadata = () => servicesMetadata("en");

export default function Page() {
  return <ServicesPage locale="en" />;
}
