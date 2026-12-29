-- T-06 Informy content and moderation foundation
-- PostgreSQL 18 / Neon. No personal case-study content is seeded here.
CREATE TABLE app_users (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), auth_subject text UNIQUE, email text UNIQUE,
 display_name text, role text NOT NULL DEFAULT 'student' CHECK (role IN ('student','editor','moderator','admin')),
 is_active boolean NOT NULL DEFAULT true, created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE news_articles (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), slug text NOT NULL UNIQUE,
 category text NOT NULL CHECK (category IN ('immigration','education','announcements','student-life')),
 status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','pending_review','published','archived')),
 published_at timestamptz, created_by uuid REFERENCES app_users(id) ON DELETE SET NULL,
 updated_by uuid REFERENCES app_users(id) ON DELETE SET NULL, created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE news_translations (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), article_id uuid NOT NULL REFERENCES news_articles(id) ON DELETE CASCADE,
 locale text NOT NULL CHECK (locale IN ('en','fa','ru','ar')), title text NOT NULL, summary text NOT NULL, body text NOT NULL,
 reviewed boolean NOT NULL DEFAULT false, reviewed_by uuid REFERENCES app_users(id) ON DELETE SET NULL, reviewed_at timestamptz,
 UNIQUE(article_id,locale)
);
CREATE TABLE case_studies (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), slug text NOT NULL UNIQUE,
 status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','pending_review','published','archived')),
 consent_to_publish boolean NOT NULL DEFAULT false, consent_recorded_at timestamptz, anonymized boolean NOT NULL DEFAULT false,
 published_at timestamptz, created_by uuid REFERENCES app_users(id) ON DELETE SET NULL,
 reviewed_by uuid REFERENCES app_users(id) ON DELETE SET NULL, created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now(),
 CHECK(status <> 'published' OR (consent_to_publish AND anonymized))
);
CREATE TABLE case_study_translations (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), case_study_id uuid NOT NULL REFERENCES case_studies(id) ON DELETE CASCADE,
 locale text NOT NULL CHECK (locale IN ('en','fa','ru','ar')), title text NOT NULL, summary text NOT NULL, body text NOT NULL,
 reviewed boolean NOT NULL DEFAULT false, reviewed_by uuid REFERENCES app_users(id) ON DELETE SET NULL, reviewed_at timestamptz,
 UNIQUE(case_study_id,locale)
);
CREATE TABLE case_submissions (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), submitter_user_id uuid REFERENCES app_users(id) ON DELETE SET NULL,
 submitter_contact text, preferred_locale text NOT NULL DEFAULT 'en' CHECK (preferred_locale IN ('en','fa','ru','ar')),
 consent_to_review boolean NOT NULL DEFAULT false, consent_to_publish boolean NOT NULL DEFAULT false,
 status text NOT NULL DEFAULT 'pending_review' CHECK (status IN ('pending_review','in_review','approved','rejected','withdrawn')),
 submitted_at timestamptz NOT NULL DEFAULT now(), reviewed_by uuid REFERENCES app_users(id) ON DELETE SET NULL,
 reviewed_at timestamptz, review_notes text, privacy_reviewed_at timestamptz, anonymized_at timestamptz,
 created_case_study_id uuid REFERENCES case_studies(id) ON DELETE SET NULL,
 CHECK(status <> 'approved' OR (consent_to_publish AND anonymized_at IS NOT NULL))
);
CREATE TABLE case_submission_translations (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), submission_id uuid NOT NULL REFERENCES case_submissions(id) ON DELETE CASCADE,
 locale text NOT NULL CHECK (locale IN ('en','fa','ru','ar')), title text NOT NULL, narrative text NOT NULL, UNIQUE(submission_id,locale)
);
CREATE TABLE migration_guides (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), slug text NOT NULL UNIQUE,
 status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','needs_review','reviewed','archived')),
 last_verified_at date, created_by uuid REFERENCES app_users(id) ON DELETE SET NULL,
 updated_by uuid REFERENCES app_users(id) ON DELETE SET NULL, created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE guide_translations (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), guide_id uuid NOT NULL REFERENCES migration_guides(id) ON DELETE CASCADE,
 locale text NOT NULL CHECK (locale IN ('en','fa','ru','ar')), title text NOT NULL, summary text NOT NULL,
 sections jsonb NOT NULL DEFAULT '[]'::jsonb CHECK(jsonb_typeof(sections)='array'),
 reviewed boolean NOT NULL DEFAULT false, reviewed_by uuid REFERENCES app_users(id) ON DELETE SET NULL, reviewed_at timestamptz,
 UNIQUE(guide_id,locale)
);
CREATE TABLE information_sources (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), label text NOT NULL, url text NOT NULL,
 source_type text NOT NULL DEFAULT 'other' CHECK(source_type IN ('law','government','university','news','personal_experience','other')),
 issuing_body text, legal_reference text, jurisdiction text NOT NULL DEFAULT 'RU', published_at date, last_verified_at date,
 notes text, created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE news_article_sources (
 article_id uuid NOT NULL REFERENCES news_articles(id) ON DELETE CASCADE,
 source_id uuid NOT NULL REFERENCES information_sources(id) ON DELETE RESTRICT, sort_order integer NOT NULL DEFAULT 0, PRIMARY KEY(article_id,source_id)
);
CREATE TABLE case_study_sources (
 case_study_id uuid NOT NULL REFERENCES case_studies(id) ON DELETE CASCADE,
 source_id uuid NOT NULL REFERENCES information_sources(id) ON DELETE RESTRICT, sort_order integer NOT NULL DEFAULT 0, PRIMARY KEY(case_study_id,source_id)
);
CREATE TABLE migration_guide_sources (
 guide_id uuid NOT NULL REFERENCES migration_guides(id) ON DELETE CASCADE,
 source_id uuid NOT NULL REFERENCES information_sources(id) ON DELETE RESTRICT, sort_order integer NOT NULL DEFAULT 0, PRIMARY KEY(guide_id,source_id)
);
CREATE TABLE content_audit_log (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), actor_user_id uuid REFERENCES app_users(id) ON DELETE SET NULL,
 entity_type text NOT NULL CHECK(entity_type IN ('news_article','case_study','case_submission','migration_guide','source','user')),
 entity_id uuid NOT NULL, action text NOT NULL, details jsonb NOT NULL DEFAULT '{}'::jsonb, created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX news_articles_status_published_idx ON news_articles(status,published_at DESC);
CREATE INDEX case_studies_status_published_idx ON case_studies(status,published_at DESC);
CREATE INDEX case_submissions_status_submitted_idx ON case_submissions(status,submitted_at DESC);
CREATE INDEX content_audit_log_entity_idx ON content_audit_log(entity_type,entity_id,created_at DESC);
CREATE INDEX information_sources_type_idx ON information_sources(source_type);
