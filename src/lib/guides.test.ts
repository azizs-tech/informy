import { describe, expect, it } from "vitest";
import { getGuide, migrationGuides } from "./guides";
import { getGuideTranslation } from "./guide-translations";
import { locales } from "./i18n";

describe("migration guides", () => {
  it("provides the three initial general migration topics", () => {
    expect(migrationGuides.map((guide) => guide.slug)).toEqual(["migration-basics", "rvpo", "vnzh"]);
  });

  it("keeps all initial legal guides visibly pending review", () => {
    expect(migrationGuides.every((guide) => guide.status === "needs-review")).toBe(true);
  });

  it("links each guide to at least one legal source", () => {
    expect(migrationGuides.every((guide) => guide.sources.length > 0 && guide.legalReferences.length > 0)).toBe(true);
  });

  it("returns a guide by slug and handles unknown slugs", () => {
    expect(getGuide("rvpo")?.legalReferences).toContain("Federal Law No. 115-FZ of 25 July 2002, Article 6.2");
    expect(getGuide("not-a-guide")).toBeUndefined();
  });

  it("provides a complete translation for every guide in all supported languages", () => {
    for (const guide of migrationGuides) {
      for (const locale of locales) {
        const translated = getGuideTranslation(guide, locale);
        expect(translated.title.length).toBeGreaterThan(0);
        expect(translated.summary.length).toBeGreaterThan(0);
        expect(translated.sections.length).toBe(guide.sections.length);
        expect(translated.sections.every((section) => section.heading.length > 0)).toBe(true);
      }
    }
  });

  it("keeps machine-prepared guide translations marked as drafts pending human review", () => {
    for (const guide of migrationGuides) {
      for (const locale of locales) {
        expect(getGuideTranslation(guide, locale).reviewStatus).toBe("draft");
      }
    }
  });
});
