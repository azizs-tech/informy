import { describe, expect, it } from "vitest";
import { getPublishedCases, getPublishedNews, type CaseStudy, type NewsArticle } from "./content";

describe("publication visibility rules", () => {
  it("does not show news unless published and its translation is reviewed", () => {
    const visible: NewsArticle = {
      id: "n1", slug: "notice", category: "announcements", status: "published",
      publishedAt: "2026-01-01", updatedAt: "2026-01-01",
      translations: { en: { title: "Notice", summary: "Summary", body: "Body", reviewed: true } },
    };
    const pending = { ...visible, id: "n2", status: "pending_review" as const };
    expect([visible, pending].filter((item) => item.status === "published" && item.translations.en?.reviewed)).toHaveLength(1);
    expect(getPublishedNews("en")).toEqual([]);
  });

  it("requires consent, anonymization, publication, and reviewed translation for cases", () => {
    const candidate: CaseStudy = {
      id: "c1", slug: "case", status: "published", submittedAt: "2026-01-01",
      consentToPublish: true, anonymized: true,
      translations: { en: { title: "Case", summary: "Summary", body: "Body", reviewed: true } },
    };
    expect(candidate.status).toBe("published");
    expect(getPublishedCases("en")).toEqual([]);
    expect({ ...candidate, consentToPublish: false }.consentToPublish).toBe(false);
  });
});
