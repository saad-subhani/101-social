import type { Metadata } from "next";
import { ServiceDetail } from "@/components/routes/ServiceDetail/ServiceDetail";
import { getService } from "@/content/services";

const service = getService("measurement");

export const metadata: Metadata = {
  title: service.title,
  description: `${service.summary} Draft service page — pending owner approval.`,
};

export default function MeasurementPage() {
  return <ServiceDetail service={service} />;
}
