import type { Metadata } from "next";
import { RouteHoldingPage } from "@/components/routes/RouteHoldingPage/RouteHoldingPage";
import { routePreviews } from "@/config/route-previews";

const preview = routePreviews["/platforms/youtube"];

export const metadata: Metadata = {
  title: preview.title,
  description: preview.summary,
};

export default function YouTubePage() {
  return <RouteHoldingPage preview={preview} />;
}
