import { notFound } from "next/navigation";
import CaseDetailContent from "@/components/case-detail-content";
import { getPublishedCases } from "@/lib/content";

export default async function CaseDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = getPublishedCases("en").find((item) => item.slug === slug);
  if (!study) notFound();
  return <CaseDetailContent study={study} />;
}
