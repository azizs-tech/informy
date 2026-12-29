import { notFound } from "next/navigation";
import GuideDetailContent from "@/components/guide-detail-content";
import { getGuide, migrationGuides } from "@/lib/guides";

export function generateStaticParams() {
  return migrationGuides.map((guide) => ({ slug: guide.slug }));
}

export default async function GuideDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();
  return <GuideDetailContent guide={guide} />;
}
