import type { Metadata } from "next";
import { RouteHoldingPage } from "@/components/routes/RouteHoldingPage/RouteHoldingPage";
import { routePreviews } from "@/config/route-previews";

const preview = routePreviews["/services/process"];

export const metadata: Metadata = {
  title: preview.title,
  description: preview.summary,
};

export default function ProcessPage() {
  return <RouteHoldingPage preview={preview} />;
}
