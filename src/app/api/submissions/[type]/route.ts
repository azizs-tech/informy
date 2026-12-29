import { NextResponse } from "next/server";
import { getSql, isDatabaseConfigured } from "@/lib/db";

const locales = new Set(["en", "fa", "ru", "ar"]);
const categories = new Set(["immigration", "education", "announcements", "student-life"]);
const limits = new Map<string, number[]>();

function validText(value: unknown, min: number, max: number): value is string {
  return typeof value === "string" && value.trim().length >= min && value.trim().length <= max;
}

export async function POST(request: Request, context: { params: Promise<{ type: string }> }) {
  const { type } = await context.params;
  if (!["cases", "news"].includes(type)) return NextResponse.json({ error: "Unknown submission type." }, { status: 404 });
  if (!isDatabaseConfigured) return NextResponse.json({ error: "Submission service is unavailable." }, { status: 503 });

  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const now = Date.now();
  const recent = (limits.get(forwarded) ?? []).filter((time) => now - time < 60 * 60 * 1000);
  if (recent.length >= 3) return NextResponse.json({ error: "Too many submissions. Please try again later." }, { status: 429 });

  let body: Record<string, unknown>;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }
  if (typeof body.website === "string" && body.website.trim()) return NextResponse.json({ ok: true }, { status: 202 });

  const locale = typeof body.locale === "string" && locales.has(body.locale) ? body.locale : "en";
  const title = body.title;
  const summary = body.summary;
  const narrative = body.body;
  const contact = typeof body.contact === "string" && body.contact.trim() ? body.contact.trim().slice(0, 254) : null;
  if (contact && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)) return NextResponse.json({ error: "Enter a valid contact email address or leave it blank." }, { status: 400 });
  if (!validText(title, 5, 160) || !validText(summary, 10, 400) || !validText(narrative, 80, 12000)) {
    return NextResponse.json({ error: "Please provide a title, short summary, and a detailed description within the stated limits." }, { status: 400 });
  }
  if (body.consentToReview !== true || body.consentToPublish !== true) return NextResponse.json({ error: "You must agree to editorial review and publication before submitting." }, { status: 400 });

  const sql = getSql();
  try {
    if (type === "cases") {
      if (body.consentToPublish !== true) return NextResponse.json({ error: "Publication consent is required for a case-study submission." }, { status: 400 });
      const rows = await sql`
        WITH submission AS (
          INSERT INTO case_submissions (submitter_contact, preferred_locale, consent_to_review, consent_to_publish, consent_recorded_at, status)
          VALUES (${contact}, ${locale}, true, true, now(), 'pending_review')
          RETURNING id
        )
        INSERT INTO case_submission_translations (submission_id, locale, title, summary, narrative)
        SELECT id, ${locale}, ${title.trim()}, ${summary.trim()}, ${narrative.trim()} FROM submission
        RETURNING submission_id
      `;
      if (!Array.isArray(rows) || rows.length === 0) throw new Error("Submission was not saved.");
    } else {
      const category = typeof body.category === "string" && categories.has(body.category) ? body.category : null;
      if (!category) return NextResponse.json({ error: "Choose a valid news category." }, { status: 400 });
      const sourceUrl = typeof body.sourceUrl === "string" && body.sourceUrl.trim() ? body.sourceUrl.trim().slice(0, 2048) : null;
      if (sourceUrl && !/^https:\/\//i.test(sourceUrl)) return NextResponse.json({ error: "Source links must use HTTPS." }, { status: 400 });
      const rows = await sql`
        WITH submission AS (
          INSERT INTO news_submissions (submitter_contact, preferred_locale, source_url, consent_to_review, consent_to_publish, status)
          VALUES (${contact}, ${locale}, ${sourceUrl}, true, true, 'pending_review')
          RETURNING id
        )
        INSERT INTO news_submission_translations (submission_id, locale, title, summary, body, category)
        SELECT id, ${locale}, ${title.trim()}, ${summary.trim()}, ${narrative.trim()}, ${category} FROM submission
        RETURNING submission_id
      `;
      if (!Array.isArray(rows) || rows.length === 0) throw new Error("Submission was not saved.");
    }
    recent.push(now);
    limits.set(forwarded, recent);
    return NextResponse.json({ ok: true, message: "Your submission has been received and is awaiting review." }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "We could not save your submission. Please try again later." }, { status: 500 });
  }
}
