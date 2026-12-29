import { NextResponse } from "next/server";
import { getSql, isDatabaseConfigured } from "@/lib/db";

const locales = new Set(["en","fa","ru","ar"]);
export async function GET(request: Request, context: { params: Promise<{ type:string }> }) {
  const {type}=await context.params;
  if(!["cases","news"].includes(type)) return NextResponse.json({error:"Not found."},{status:404});
  if(!isDatabaseConfigured) return NextResponse.json({items:[]});
  const url=new URL(request.url);
  const locale=locales.has(url.searchParams.get("locale")??"")?url.searchParams.get("locale")!:"en";
  const slug=url.searchParams.get("slug");
  const sql=getSql();
  if(type==="cases") {
    const rows=await sql`
      SELECT c.id,c.slug,c.published_at AS "publishedAt",t.locale,t.title,t.summary,t.body
      FROM case_studies c JOIN case_study_translations t ON t.case_study_id=c.id
      WHERE c.status='published' AND c.consent_to_publish=true AND c.anonymized=true
        AND t.locale=${locale} AND t.reviewed=true AND (${slug}::text IS NULL OR c.slug=${slug})
      ORDER BY c.published_at DESC NULLS LAST LIMIT 100
    `;
    return NextResponse.json({items:rows});
  }
  const rows=await sql`
    SELECT n.id,n.slug,n.category,n.published_at AS "publishedAt",t.locale,t.title,t.summary,t.body,src.url AS "sourceUrl"
    FROM news_articles n JOIN news_translations t ON t.article_id=n.id
    LEFT JOIN LATERAL (SELECT i.url FROM news_article_sources ns JOIN information_sources i ON i.id=ns.source_id WHERE ns.article_id=n.id ORDER BY ns.sort_order LIMIT 1) src ON true
    WHERE n.status='published' AND t.locale=${locale} AND t.reviewed=true
      AND (${slug}::text IS NULL OR n.slug=${slug})
    ORDER BY n.published_at DESC NULLS LAST LIMIT 100
  `;
  return NextResponse.json({items:rows});
}
