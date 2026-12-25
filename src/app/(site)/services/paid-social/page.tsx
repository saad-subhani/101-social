import type { Metadata } from "next";
import { RouteHoldingPage } from "@/components/routes/RouteHoldingPage/RouteHoldingPage";
import { routePreviews } from "@/config/route-previews";

const preview = routePreviews["/services/paid-social"];

export const metadata: Metadata = {
  title: preview.title,
  description: preview.summary,
};

export default function PaidSocialPage() {
  return <RouteHoldingPage preview={preview} />;
}
