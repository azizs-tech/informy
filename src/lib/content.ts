export const contentLanguages = ["en", "fa", "ru", "ar"] as const;
export type ContentLanguage = (typeof contentLanguages)[number];

export type EditorialStatus = "draft" | "pending_review" | "published" | "archived";
export type NewsCategory =
  | "immigration"
  | "education"
  | "announcements"
  | "student-life";

export interface LocalizedText {
  en: string;
  fa: string;
  ru: string;
  ar: string;
}

export interface NewsArticle {
  id: string;
  slug: string;
  category: NewsCategory;
  status: EditorialStatus;
  publishedAt: string | null;
  updatedAt: string;
  translations: Partial<Record<ContentLanguage, {
    title: string;
    summary: string;
    body: string;
    reviewed: boolean;
  }>>;
  sourceUrl?: string;
  sourceLabel?: string;
}

export interface CaseStudy {
  id: string;
  slug: string;
  status: EditorialStatus;
  submittedAt: string;
  consentToPublish: boolean;
  anonymized: boolean;
  translations: Partial<Record<ContentLanguage, {
    title: string;
    summary: string;
    body: string;
    reviewed: boolean;
  }>>;
}

export const newsArticles: NewsArticle[] = [];
export const caseStudies: CaseStudy[] = [];

export function getPublishedNews(language: ContentLanguage, articles: NewsArticle[] = newsArticles): NewsArticle[] {
  return articles.filter(
    (article) =>
      article.status === "published" &&
      article.translations[language]?.reviewed === true,
  );
}

export function getPublishedCases(language: ContentLanguage, studies: CaseStudy[] = caseStudies): CaseStudy[] {
  return studies.filter(
    (study) =>
      study.status === "published" &&
      study.consentToPublish &&
      study.anonymized &&
      study.translations[language]?.reviewed === true,
  );
}
