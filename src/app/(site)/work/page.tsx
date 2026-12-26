import type { Metadata } from "next";
import { WorkArchive } from "@/components/routes/WorkArchive/WorkArchive";
import { workCategories, workPage } from "@/content/work";
import { resolveActiveCategory } from "@/lib/category";

export const metadata: Metadata = {
  title: workPage.title,
  description: `${workPage.summary} Draft work archive — pending owner approval.`,
};

type WorkPageProps = {
  searchParams: Promise<{ category?: string | string[] }>;
};

export default async function WorkPage({ searchParams }: WorkPageProps) {
  const { category } = await searchParams;
  const activeCategory = resolveActiveCategory(category, workCategories);

  return <WorkArchive activeCategory={activeCategory} />;
}
