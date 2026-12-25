import type { Metadata } from "next";
import { RouteHoldingPage } from "@/components/routes/RouteHoldingPage/RouteHoldingPage";
import { routePreviews } from "@/config/route-previews";

const preview = routePreviews["/about"];

export const metadata: Metadata = {
  title: preview.title,
  description: preview.summary,
};

export default function AboutPage() {
  return <RouteHoldingPage preview={preview} />;
}
