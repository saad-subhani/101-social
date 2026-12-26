import type { Metadata } from "next";
import { ServiceHub } from "@/components/routes/ServiceHub/ServiceHub";
import { serviceHub } from "@/content/services";

export const metadata: Metadata = {
  title: serviceHub.title,
  description: `${serviceHub.summary} Draft services hub — pending owner approval.`,
};

export default function ServicesPage() {
  return <ServiceHub />;
}
