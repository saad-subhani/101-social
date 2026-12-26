import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyDetail } from "@/components/routes/CaseStudyDetail/CaseStudyDetail";
import { getPublishedCaseStudy, publishedCaseStudies } from "@/content/work";

export const dynamicParams = false;

type CaseStudyPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return publishedCaseStudies.map((caseStudy) => ({
    slug: caseStudy.slug,
  }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const caseStudy = getPublishedCaseStudy(slug);

  if (!caseStudy) {
    return {};
  }

  return {
    title: caseStudy.title,
    description: `${caseStudy.summary} Draft ${
      caseStudy.type === "illustrative"
        ? "illustrative concept"
        : "client case study"
    } — pending owner approval.`,
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const caseStudy = getPublishedCaseStudy(slug);

  if (!caseStudy) {
    notFound();
  }

  return <CaseStudyDetail caseStudy={caseStudy} />;
}
