import { NextResponse } from "next/server";
import { getStaffAccess } from "@/lib/auth/staff";

const categories = new Set(["immigration", "education", "announcements", "student-life"]);

export async function GET(_request: Request, context: { params: Promise<{ type: string }> }) {
  const access = await getStaffAccess();
  if (access.status !== "ok") return NextResponse.json({ error: "Not authorised." }, { status: access.status === "unauthenticated" ? 401 : access.status === "forbidden" ? 403 : 503 });
  const { type } = await context.params;
  if (!["cases", "news"].includes(type)) return NextResponse.json({ error: "Unknown queue." }, { status: 404 });
  const sql = (await import("@/lib/db")).getSql();
  if (type === "cases") {
    const rows = await sql`
      SELECT s.id, s.status, s.submitted_at, s.submitter_contact, s.consent_to_publish,
             t.locale, t.title, t.summary, t.narrative AS body
      FROM case_submissions s
      JOIN case_submission_translations t ON t.submission_id = s.id
      WHERE s.status IN ('pending_review','in_review')
      ORDER BY s.submitted_at ASC
      LIMIT 100
    `;
    return NextResponse.json({ items: rows });
  }
  const rows = await sql`
    SELECT s.id, s.status, s.submitted_at, s.submitter_contact, s.source_url,
           t.locale, t.title, t.summary, t.body, t.category
    FROM news_submissions s
    JOIN news_submission_translations t ON t.submission_id = s.id
    WHERE s.status IN ('pending_review','in_review')
    ORDER BY s.submitted_at ASC
    LIMIT 100
  `;
  return NextResponse.json({ items: rows });
}

export async function PATCH(request: Request, context: { params: Promise<{ type: string }> }) {
  const access = await getStaffAccess();
  if (access.status !== "ok") return NextResponse.json({ error: "Not authorised." }, { status: access.status === "unauthenticated" ? 401 : access.status === "forbidden" ? 403 : 503 });
  const { type } = await context.params;
  if (!["cases", "news"].includes(type)) return NextResponse.json({ error: "Unknown queue." }, { status: 404 });
  let input: Record<string, unknown>;
  try { input = await request.json(); } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }
  const id = typeof input.id === "string" ? input.id : "";
  const action = input.action;
  if (access.profile.role === "moderator" && action === "approve") return NextResponse.json({ error: "Moderators cannot publish content." }, { status: 403 });
  if (!/^[0-9a-f-]{36}$/i.test(id) || !["save","approve","reject"].includes(String(action))) return NextResponse.json({ error: "Invalid moderation request." }, { status: 400 });
  const sql = (await import("@/lib/db")).getSql();
  const actor = access.profile.id;

  if (action === "reject") {
    if (type === "cases") {
      await sql`WITH changed AS (UPDATE case_submissions SET status='rejected', reviewed_by=${actor}, reviewed_at=now(), review_notes=${typeof input.note === "string" ? input.note.slice(0,2000) : null} WHERE id=${id} AND status IN ('pending_review','in_review') RETURNING id) INSERT INTO content_audit_log(actor_user_id,entity_type,entity_id,action) SELECT ${actor},'case_submission',id,'rejected' FROM changed`;
    } else {
      await sql`WITH changed AS (UPDATE news_submissions SET status='rejected', reviewed_by=${actor}, reviewed_at=now(), review_notes=${typeof input.note === "string" ? input.note.slice(0,2000) : null} WHERE id=${id} AND status IN ('pending_review','in_review') RETURNING id) INSERT INTO content_audit_log(actor_user_id,entity_type,entity_id,action) SELECT ${actor},'news_submission',id,'rejected' FROM changed`;
    }
    return NextResponse.json({ ok: true });
  }

  const title = typeof input.title === "string" ? input.title.trim() : "";
  const summary = typeof input.summary === "string" ? input.summary.trim() : "";
  const body = typeof input.body === "string" ? input.body.trim() : "";
  const locale = typeof input.locale === "string" ? input.locale : "en";
  if (title.length < 5 || title.length > 160 || body.length < 80 || body.length > 12000) return NextResponse.json({ error: "Title or body is outside the allowed length." }, { status: 400 });

  if (type === "cases") {
    const anonymized = input.anonymized === true;
    if (action === "approve" && !anonymized) return NextResponse.json({ error: "Mark the story as anonymised only after removing identifying details." }, { status: 400 });
    const rows = await sql`
      WITH source AS (
        SELECT s.id, s.consent_to_publish, t.locale
        FROM case_submissions s JOIN case_submission_translations t ON t.submission_id=s.id AND t.locale=${locale}
        WHERE s.id=${id} AND s.status IN ('pending_review','in_review')
      ), saved AS (
        UPDATE case_submission_translations t SET title=${title}, summary=${summary || title}, narrative=${body}
        FROM source WHERE t.submission_id=source.id AND t.locale=source.locale RETURNING t.submission_id
      ), created AS (
        INSERT INTO case_studies(slug,status,consent_to_publish,consent_recorded_at,anonymized,published_at,reviewed_by)
        SELECT 'student-experience-' || replace(id::text,'-',''), 'published', consent_to_publish, now(), true, now(), ${actor}
        FROM source WHERE ${action === "approve"} AND EXISTS(SELECT 1 FROM saved)
        RETURNING id
      ), translated AS (
        INSERT INTO case_study_translations(case_study_id,locale,title,summary,body,reviewed,reviewed_by,reviewed_at)
        SELECT created.id, ${locale}, ${title}, ${summary || title}, ${body}, true, ${actor}, now() FROM created
        RETURNING case_study_id
      ), changed AS (
        UPDATE case_submissions SET status=${action === "approve" ? "approved" : "in_review"}, reviewed_by=${actor}, reviewed_at=now(), anonymized_at=CASE WHEN ${action === "approve"} THEN now() ELSE anonymized_at END, privacy_reviewed_at=CASE WHEN ${action === "approve"} THEN now() ELSE privacy_reviewed_at END, created_case_study_id=(SELECT id FROM created)
        WHERE id=${id} AND EXISTS(SELECT 1 FROM saved) RETURNING id
      )
      INSERT INTO content_audit_log(actor_user_id,entity_type,entity_id,action,details)
      SELECT ${actor},'case_submission',id,${action === "approve" ? "approved_and_published" : "edited"},jsonb_build_object('locale',${locale},'anonymized',${anonymized}) FROM changed
      RETURNING entity_id
    `;
    if (!Array.isArray(rows) || rows.length === 0) return NextResponse.json({ error: "Submission not found or no matching translation." }, { status: 404 });
  } else {
    const category = typeof input.category === "string" && categories.has(input.category) ? input.category : null;
    if (!category || summary.length < 10 || summary.length > 400) return NextResponse.json({ error: "A valid category and summary are required." }, { status: 400 });
    const sourceUrl = typeof input.sourceUrl === "string" && input.sourceUrl.trim() ? input.sourceUrl.trim().slice(0,2048) : null;
    if (sourceUrl && !/^https:\/\//i.test(sourceUrl)) return NextResponse.json({ error: "Source links must use HTTPS." }, { status: 400 });
    if (action === "approve") {
      const existing = await sql`SELECT source_url FROM news_submissions WHERE id=${id} AND status IN ('pending_review','in_review')`;
      const existingRows = existing as Array<{ source_url: string | null }>;
      const existingUrl = existingRows[0]?.source_url ?? null;
      if (!sourceUrl && !existingUrl) return NextResponse.json({ error: "Add and verify a source URL before publishing news." }, { status: 400 });
    }
    const rows = await sql`
      WITH source AS (
        SELECT s.id, s.source_url, t.locale FROM news_submissions s
        JOIN news_submission_translations t ON t.submission_id=s.id AND t.locale=${locale}
        WHERE s.id=${id} AND s.status IN ('pending_review','in_review')
      ), saved AS (
        UPDATE news_submission_translations t SET title=${title}, summary=${summary}, body=${body}, category=${category}
        FROM source WHERE t.submission_id=source.id AND t.locale=source.locale RETURNING t.submission_id
      ), article AS (
        INSERT INTO news_articles(slug,category,status,published_at,created_by,updated_by)
        SELECT 'student-news-' || replace(id::text,'-',''), ${category}, 'published', now(), ${actor}, ${actor}
        FROM source WHERE ${action === "approve"} AND EXISTS(SELECT 1 FROM saved) RETURNING id
      ), source_record AS (
        INSERT INTO information_sources(label,url,source_type,notes)
        SELECT 'Student-submitted news source', COALESCE(${sourceUrl}, source_url), 'news', 'Submitted by a student; checked during editorial review.'
        FROM source WHERE ${action === "approve"} AND COALESCE(${sourceUrl}, source_url) IS NOT NULL
        RETURNING id
      ), linked_source AS (
        INSERT INTO news_article_sources(article_id,source_id)
        SELECT article.id, source_record.id FROM article CROSS JOIN source_record
        RETURNING article_id
      ), translated AS (
        INSERT INTO news_translations(article_id,locale,title,summary,body,reviewed,reviewed_by,reviewed_at)
        SELECT article.id, ${locale}, ${title}, ${summary}, ${body}, true, ${actor}, now() FROM article RETURNING article_id
      ), changed AS (
        UPDATE news_submissions SET status=${action === "approve" ? "approved" : "in_review"}, reviewed_by=${actor}, reviewed_at=now(), created_news_article_id=(SELECT id FROM article)
        WHERE id=${id} AND EXISTS(SELECT 1 FROM saved) RETURNING id
      )
      INSERT INTO content_audit_log(actor_user_id,entity_type,entity_id,action,details)
      SELECT ${actor},'news_submission',id,${action === "approve" ? "approved_and_published" : "edited"},jsonb_build_object('locale',${locale},'source_url',${sourceUrl}) FROM changed
      RETURNING entity_id
    `;
    if (!Array.isArray(rows) || rows.length === 0) return NextResponse.json({ error: "Submission not found or no matching translation." }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
