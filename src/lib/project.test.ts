import { describe, expect, it } from "vitest";
import { isSupportedLanguage, projectName, supportedLanguages } from "./project";

describe("project configuration", () => {
  it("uses the Informy product name", () => {
    expect(projectName).toBe("Informy");
  });

  it("lists the four planned interface languages", () => {
    expect(supportedLanguages.map((language) => language.code)).toEqual([
      "en",
      "fa",
      "ru",
      "ar",
    ]);
  });

  it("recognizes supported language codes only", () => {
    expect(isSupportedLanguage("fa")).toBe(true);
    expect(isSupportedLanguage("de")).toBe(false);
  });
});
