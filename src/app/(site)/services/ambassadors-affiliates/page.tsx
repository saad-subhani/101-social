import type { Metadata } from "next";
import { RouteHoldingPage } from "@/components/routes/RouteHoldingPage/RouteHoldingPage";
import { routePreviews } from "@/config/route-previews";

const preview = routePreviews["/services/ambassadors-affiliates"];

export const metadata: Metadata = {
  title: preview.title,
  description: preview.summary,
};

export default function AmbassadorsAffiliatesPage() {
  return <RouteHoldingPage preview={preview} />;
}
