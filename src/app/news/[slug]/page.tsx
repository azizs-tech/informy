import { notFound } from "next/navigation";
import NewsDetailContent from "@/components/news-detail-content";
import { getPublishedNews } from "@/lib/content";

export default async function NewsDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getPublishedNews("en").find((item) => item.slug === slug);
  if (!article) notFound();
  return <NewsDetailContent article={article} />;
}
