import { describe, expect, it } from "vitest";
import { isRtlLocale, localeNames, locales } from "./i18n";

describe("Informy language support", () => {
  it("defines the four agreed languages", () => {
    expect(locales).toEqual(["en", "fa", "ru", "ar"]);
    expect(Object.keys(localeNames)).toHaveLength(4);
  });

  it("marks Persian and Arabic as right-to-left", () => {
    expect(isRtlLocale("fa")).toBe(true);
    expect(isRtlLocale("ar")).toBe(true);
    expect(isRtlLocale("en")).toBe(false);
    expect(isRtlLocale("ru")).toBe(false);
  });
});
