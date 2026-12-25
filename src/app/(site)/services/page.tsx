import type { Metadata } from "next";
import { RouteHoldingPage } from "@/components/routes/RouteHoldingPage/RouteHoldingPage";
import { routePreviews } from "@/config/route-previews";

const preview = routePreviews["/services"];

export const metadata: Metadata = {
  title: preview.title,
  description: preview.summary,
};

export default function ServicesPage() {
  return <RouteHoldingPage preview={preview} />;
}
