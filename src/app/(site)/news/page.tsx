import type { Metadata } from "next";
import { NewsPage } from "@/components/routes/NewsPage/NewsPage";
import { newsPage } from "@/content/news";

export const metadata: Metadata = {
  title: newsPage.title,
  description: `${newsPage.summary} Draft news page — pending owner approval.`,
};

export default function NewsRoutePage() {
  return <NewsPage />;
}
