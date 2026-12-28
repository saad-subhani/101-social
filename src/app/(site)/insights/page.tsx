import type { Metadata } from "next";
import { InsightsIndex } from "@/components/routes/InsightsIndex/InsightsIndex";
import { insightsPage, insightCategories } from "@/content/insights";
import { resolveActiveCategory } from "@/lib/category";

export const metadata: Metadata = {
  title: "Creator and brand insights in London | 101 Social",
  description: insightsPage.summary,
};

type InsightsPageProps = {
  searchParams: Promise<{ category?: string | string[] }>;
};

export default async function InsightsPage({
  searchParams,
}: InsightsPageProps) {
  const { category } = await searchParams;
  const activeCategory = resolveActiveCategory(category, insightCategories);

  return <InsightsIndex activeCategory={activeCategory} />;
}
