# Open findings

## IMP-001 — Legal information needs authoritative review
- **Severity:** High
- **Where:** Planned guides and procedure content
- **Risk:** Residence and migration requirements can change; unverified or outdated guidance could mislead students.
- **Fix idea:** Store official source URLs, jurisdiction/scope, last-checked date, and reviewer status with each guide. Require human review before publication.
- **Status:** Open

## IMP-002 — Case-study privacy and consent requirements are not defined
- **Severity:** High
- **Where:** Planned case-study submission workflow
- **Risk:** Submissions may contain personal or immigration-document information.
- **Fix idea:** Define consent, redaction, retention, deletion, and moderation rules before enabling submissions. Explicitly prohibit passport scans and unnecessary identifiers.
- **Status:** Open

## IMP-003 — Translation quality needs human review
- **Severity:** Medium
- **Where:** Planned multilingual content workflow
- **Risk:** Automated translations may distort legal terminology.
- **Fix idea:** Keep translations in draft/pending-review state until an editor approves them.
- **Status:** Open


## IMP-004 — Guide content needs multilingual editorial review
- **Severity:** Medium
- **Where:** `src/lib/guides.ts`
- **Risk:** The first guide summaries are English-only and are not yet approved legal translations.
- **Fix idea:** Add Persian, Russian, and Arabic translations and require a qualified human reviewer to approve each language before presenting it as reviewed.
- **Status:** Open
