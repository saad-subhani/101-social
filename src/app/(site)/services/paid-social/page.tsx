import type { Metadata } from "next";
import { ServiceDetail } from "@/components/routes/ServiceDetail/ServiceDetail";
import { getService } from "@/content/services";

const service = getService("paid-social");

export const metadata: Metadata = {
  title: service.title,
  description: `${service.summary} Draft service page — pending owner approval.`,
};

export default function PaidSocialPage() {
  return <ServiceDetail service={service} />;
}
