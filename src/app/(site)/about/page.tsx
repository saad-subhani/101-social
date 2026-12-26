import type { Metadata } from "next";
import { AboutPage } from "@/components/routes/AboutPage/AboutPage";
import { aboutPage } from "@/content/about";

export const metadata: Metadata = {
  title: "About",
  description: `${aboutPage.lead} Draft About page — pending owner approval.`,
};

export default function AboutRoutePage() {
  return <AboutPage />;
}
