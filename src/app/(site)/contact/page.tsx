import type { Metadata } from "next";
import { RouteHoldingPage } from "@/components/routes/RouteHoldingPage/RouteHoldingPage";
import { routePreviews } from "@/config/route-previews";

const preview = routePreviews["/contact"];

export const metadata: Metadata = {
  title: preview.title,
  description: preview.summary,
};

export default function ContactPage() {
  return <RouteHoldingPage preview={preview} />;
}
