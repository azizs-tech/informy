import { describe, expect, it } from "vitest";
import { getGuide, migrationGuides } from "./guides";

describe("migration guides", () => {
  it("provides the three initial general migration topics", () => {
    expect(migrationGuides.map((guide) => guide.slug)).toEqual([
      "migration-basics",
      "rvpo",
      "vnzh",
    ]);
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
});
