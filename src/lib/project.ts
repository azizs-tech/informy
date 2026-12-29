export const supportedLanguages = [
  { code: "en", name: "English" },
  { code: "fa", name: "فارسی" },
  { code: "ru", name: "Русский" },
  { code: "ar", name: "العربية" },
] as const;

export const projectName = "Informy";

export function isSupportedLanguage(code: string): boolean {
  return supportedLanguages.some((language) => language.code === code);
}
