-- T-07 public submissions and editorial moderation.
-- Apply through the documented migration process; do not run against production ad hoc.
CREATE TABLE news_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  submitter_contact text,
  preferred_locale text NOT NULL DEFAULT 'en' CHECK (preferred_locale IN ('en','fa','ru','ar')),
  source_url text,
  consent_to_review boolean NOT NULL DEFAULT false,
  consent_to_publish boolean NOT NULL DEFAULT false,
  status text NOT NULL DEFAULT 'pending_review' CHECK (status IN ('pending_review','in_review','approved','rejected','withdrawn')),
  submitted_at timestamptz NOT NULL DEFAULT now(),
  reviewed_by uuid REFERENCES app_users(id) ON DELETE SET NULL,
  reviewed_at timestamptz,
  review_notes text,
  created_news_article_id uuid REFERENCES news_articles(id) ON DELETE SET NULL
);
CREATE TABLE news_submission_translations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  submission_id uuid NOT NULL REFERENCES news_submissions(id) ON DELETE CASCADE,
  locale text NOT NULL CHECK (locale IN ('en','fa','ru','ar')),
  title text NOT NULL,
  summary text NOT NULL,
  body text NOT NULL,
  category text NOT NULL CHECK (category IN ('immigration','education','announcements','student-life')),
  UNIQUE(submission_id, locale)
);
ALTER TABLE content_audit_log DROP CONSTRAINT content_audit_log_entity_type_check;
ALTER TABLE content_audit_log ADD CONSTRAINT content_audit_log_entity_type_check CHECK (entity_type IN ('news_article','case_study','case_submission','news_submission','migration_guide','source','user'));
ALTER TABLE case_submissions ADD COLUMN consent_recorded_at timestamptz;
ALTER TABLE case_submission_translations ADD COLUMN summary text NOT NULL DEFAULT '';
CREATE INDEX news_submissions_status_submitted_idx ON news_submissions(status, submitted_at DESC);
