import { describe, expect, it } from "vitest";
import { getPublishedCases, getPublishedNews, type CaseStudy, type NewsArticle } from "./content";

const translation = { title: "Title", summary: "Summary", body: "Body", reviewed: true };

describe("publication visibility rules", () => {
  it("shows only published news with a reviewed translation", () => {
    const articles: NewsArticle[] = [
      { id: "1", slug: "published", category: "announcements", status: "published", publishedAt: "2026-01-01", updatedAt: "2026-01-01", translations: { en: translation } },
      { id: "2", slug: "pending", category: "announcements", status: "pending_review", publishedAt: null, updatedAt: "2026-01-01", translations: { en: translation } },
      { id: "3", slug: "unreviewed", category: "announcements", status: "published", publishedAt: "2026-01-01", updatedAt: "2026-01-01", translations: { en: { ...translation, reviewed: false } } },
    ];
    expect(getPublishedNews("en", articles).map((article) => article.slug)).toEqual(["published"]);
  });

  it("requires publication, consent, anonymization, and reviewed translation for cases", () => {
    const base: CaseStudy = { id: "1", slug: "case", status: "published", submittedAt: "2026-01-01", consentToPublish: true, anonymized: true, translations: { en: translation } };
    const studies: CaseStudy[] = [
      base,
      { ...base, id: "2", slug: "no-consent", consentToPublish: false },
      { ...base, id: "3", slug: "not-anonymized", anonymized: false },
      { ...base, id: "4", slug: "pending", status: "pending_review" },
    ];
    expect(getPublishedCases("en", studies).map((study) => study.slug)).toEqual(["case"]);
  });
});
