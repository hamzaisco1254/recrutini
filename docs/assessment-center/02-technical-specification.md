# Assessment Center: technical, scoring and reporting specification

This describes what is built. It follows the existing stack and changes nothing in it: Next.js 16
(App Router, server actions), Prisma on Neon Postgres, the site's own stylesheet and bilingual
routing, and the admin sign-in that already exists.

## 1. Integration with the existing platform

| Existing element | How the Assessment Center uses it |
| --- | --- |
| Design system (`globals.css`, `.card`, `.btn`, `.badge`, serif headings) | Reused. New rules are prefixed `ac-` and added to the same stylesheet. |
| Navigation (`SiteChrome.tsx`) | One new entry in the header menu and one in the footer, in both languages |
| Languages (`(en)` and `(fr)/fr` route groups, `proxy.ts`) | `/assessments` and `/fr/assessments`, added to the list of localised paths |
| Candidate access | The site has no candidate accounts: an order file opens with a reference and a signed cookie. Assessments use the same pattern, with a private code and their own cookie. |
| Admin sign-in | A shared report opens inside the existing admin, on the candidate's order |
| Daily cron (`/api/cron/reminders`) | Also deletes expired sittings |
| Privacy page, sitemap, README | Extended |

Nothing was rebuilt and no dependency was added to the running site except `server-only`. `vitest`
is a development dependency for the scoring tests.

## 2. Architecture

Five layers, kept in separate files so that each can change alone.

| Layer | Where | Runs on |
| --- | --- | --- |
| Content: items and response scales | `src/assessments/<instrument>/items.ts` (and `items.json`) | Server |
| Administration: showing items, saving answers | `src/components/assessments/Runner.tsx`, `src/server/assessments.ts` | Browser and server |
| Scoring: pure functions from answers to scores | `src/assessments/<instrument>/scoring.ts` | Server only |
| Interpretation: what a score may be said to mean | `src/assessments/<instrument>/content.ts` | Server |
| Reporting: the page a candidate reads | `src/components/assessments/ReportBody.tsx` | Server |

`src/assessments/registry.ts` holds one entry per instrument, and `src/assessments/engine.ts` is the
only file that knows how each one is administered and scored. Adding an instrument is one folder,
one registry entry and one case in the engine. Removing one is the reverse.

Each registry entry carries:

| Field | Purpose |
| --- | --- |
| `id`, `slug` | Unique identifier and URL segment |
| `version` | Version of items plus scoring, stored with every sitting |
| `officialName`, `developer`, `references` | Scientific documentation |
| `licence`, `attribution`, `modifications` | Licensing status and the notices it requires |
| `languages` | Languages in which the items exist |
| `validation`, `validationNote` | Status of each language version: validated, adapted or experimental |
| `measures`, `useful`, `population`, `limitations` | Content of the information page |
| `prompt`, `instructions`, `requireAll`, `itemCount`, `minutes` | Administration |

### Protection of keys and scoring

- `engine.ts`, the scoring modules and the reasoning answer key import `server-only`: importing them
  from browser code fails the build.
- The browser receives item identifiers, item text and response options. It never receives a scale
  name, a keying direction or a correct answer. A test checks the serialised form sent to the browser
  for those fields.
- The browser never sends a score. The server recomputes it from stored answers.
- Explanations of the reasoning questions are rendered on the server, only inside a finished report.
- No commercial test content exists anywhere in the repository. The published items of the two
  public instruments are, by their nature, public.

## 3. Database

One table, added to the existing schema with `prisma db push`. No existing table changes.

```prisma
enum AssessmentStatus { IN_PROGRESS  COMPLETED }

model AssessmentSession {
  id             String           @id @default(cuid())
  code           String           @unique   // AS-XXXX-XXXX, held by the candidate
  instrument     String                     // registry id
  version        String                     // items + scoring version at the time
  locale         String           @default("en")  // language of the items
  status         AssessmentStatus @default(IN_PROGRESS)
  answers        Json             @default("{}")  // item id -> response
  result         Json?                      // written once, at completion
  consentVersion String
  consentAt      DateTime
  sharedOrderRef String?                    // set only if the candidate shares
  startedAt      DateTime         @default(now())
  completedAt    DateTime?
  updatedAt      DateTime         @updatedAt
  expiresAt      DateTime                   // enforced by the daily job

  @@index([sharedOrderRef])
  @@index([expiresAt])
}
```

Design choices:

- **Data minimisation.** No name, email, phone or IP address is stored with a sitting. Scientific
  documentation, items and licences live in code, under version control, not in the database.
- **Version stored with each sitting**, so a result can always be read against the items and scoring
  that produced it.
- **Language stored with each sitting**, because it decides whether the sitting was of the validated
  original or of an adaptation.
- **History** is every sitting whose code the browser holds, or whose code the candidate types.

### Access control

Starting a sitting requires a paid Orientation order on which the psychologist has
opened that test: the browser must hold the order-file pass (`recrutini_track`,
obtained with the order reference and its email) for an order whose pack is
`ORIENTATION`, payment `PAID`, status not `CANCELLED`, and whose `approvedTests`
lists the test (`src/lib/orientation-access.ts`). Until then the client sees each
test's name and scientific sources only. The admin may also start one. The order is checked
at start and is not written on the sitting.

| Actor | Can do |
| --- | --- |
| Visitor without a paid orientation booking | Read the catalogue and the information pages; cannot start |
| Orientation client (paid) | Start a sitting; share a report with their psychologist in one click |
| Candidate holding the code | Open, resume, read, share, stop sharing, delete |
| Anyone else | Nothing. A code has 40 random bits and lookups by code are rate-limited. |
| Coach (admin) | Read a report only while the candidate shares it. Sharing requires the candidate's own order reference and the email of that order. |
| Employers, recruiters | No access exists |

The pass is a signed, http-only cookie listing codes. Reports are served with `noindex` and are
never cached.

### Retention

| Data | Kept |
| --- | --- |
| Unfinished sitting | 30 days after the last answer |
| Finished result | 12 months after completion |
| Any sitting | Until the candidate deletes it, which is immediate and permanent |

## 4. User experience

| Step | Page | What happens |
| --- | --- | --- |
| Discover | `/assessments` | Four sections (career orientation, personality, cognitive skills, professional situations), each instrument with its status badge, length and time. The fourth section explains why no test is offered yet. The candidate's own sittings on this device, and a field to reopen one by code. |
| Decide | `/assessments/<slug>` | What it measures, why it is useful, who it is for, scientific status of this language version, limitations, privacy, references, licence. Consent box and start button come last. |
| Sit | `/assessments/session/<code>` | Instructions and the private code; then one item per screen with a progress bar. Each answer is saved as it is given. Tap, click or number keys; arrow keys to move; back button. Closing the tab loses nothing: the sitting resumes at the first unanswered item. |
| Review | same page | Unanswered items are listed before scoring. Published instruments require every item; the practice allows skipping. |
| Read | `/assessments/report/<code>` | The report, with save as PDF, share with coach, delete. |

Accessibility: real radio inputs inside a fieldset, visible focus, keyboard operation throughout,
focus moved to each new item so that screen readers announce it, live region for the save state,
progress bar with ARIA values, layout designed for phone width first. No timer is used: none of the
instruments is timed.

Administration follows each instrument's documentation: official item order, official response
labels, and the instructions kept in the language of the items. For the IPIP-NEO-120 the standard
IPIP instruction is used ("Describe yourself as you generally are now...").

## 5. Scoring specifications

### 5.1 O*NET Interest Profiler Short Form

| Aspect | Specification |
| --- | --- |
| Items | 60, ten per interest area, in the official order (two per area in turn) |
| Response format | Strongly dislike 0, Dislike 1, Unsure 2, Like 3, Strongly like 4 |
| Reverse-keyed items | None |
| Missing data | Not allowed. All 60 answers are required; nothing is imputed. |
| Formula | Area score = sum of its ten responses. Range 0 to 40. |
| Derived values | Areas ranked from highest to lowest; the three highest form the interest code |
| Ties | Reported, not broken. The paper form leaves the choice to the respondent, and so does the report. |
| Flat profile | Six identical scores are reported as not interpretable |
| Score type | Raw. No standard score, no percentile, no norm group. |
| Source | O*NET Interest Profiler Manual (2021), p. 32 |

### 5.2 IPIP-NEO-120

| Aspect | Specification |
| --- | --- |
| Items | 120 in published order; 24 per domain, 4 per facet |
| Response format | Very inaccurate 1 to Very accurate 5 |
| Reverse-keyed items | 55 items: response replaced by 6 minus the response |
| Missing data | Not allowed. All 120 answers are required. |
| Formula | Facet score = sum of its 4 keyed responses (4 to 20). Domain score = sum of its 6 facets (24 to 120). |
| Displayed value | Mean keyed response, 1 to 5, with the raw sum alongside |
| Descriptive bands | Mean below 2.5 "lower", 2.5 to 3.5 "middle", above 3.5 "higher". These describe where the answers sit **on the response scale**. They are not norm bands and are worded accordingly. |
| Score type | Raw. No T-score, no percentile. The IPIP publishes no norms, and no Tunisian sample exists. |
| Source | Johnson (2014); IPIP scoring instructions, https://ipip.ori.org/newScoringInstructions.htm |

### 5.3 Reasoning practice

| Aspect | Specification |
| --- | --- |
| Items | 18 original multiple-choice questions, four options, one correct |
| Missing data | A skipped question is recorded as skipped and counted as not solved |
| Formula | Number solved per area (0 to 6) |
| Score type | Criterion-referenced count. No total "ability" score, no pass mark, no comparison. |

### Raw, standardised, norm-referenced, criterion-referenced

Only raw scores and criterion-referenced counts are produced. No standardised or norm-referenced
score appears anywhere, because no suitable norm group exists for Tunisian candidates and foreign
norms would mislead. If Tunisian data are collected later (see the roadmap), norm-referenced scores
can be added as a separate, labelled layer without touching raw scoring.

### Tests

`npm test` runs 32 automated checks, including: item counts and structure; the official item order;
hand-scored answer sheets for each instrument; reverse-keying; refusal of incomplete or invalid
sheets; ties and flat profiles; the answer key of every reasoning question; absence of keys in what
is sent to the browser; the licence notices; and the rule that no translation or original exercise
is ever labelled as validated.

## 6. Report specification

Every report contains: the assessment and its official name; scientific status of the version sat;
date, language of the items and version; results with a bar chart; interpretation; limits; references;
and the statement that it is not a clinical diagnosis and must not be used to select, rank or reject
anyone.

| Report | Results and chart | Interpretation | Strengths and development | Occupations | Next steps |
| --- | --- | --- | --- | --- | --- |
| Career interests | Six bars, raw score out of 40 | The three highest areas, described with the O*NET database's own descriptions; the lowest area | What a high interest may indicate about motivation, stated as interest, not ability; questions to explore each area | Examples whose first interest area in the O*NET 31.0 Database matches, grouped by level of preparation. Presented as leads, not as recommendations. | Practical exploration steps |
| Personality | Five bars and thirty facet bars on the 1 to 5 response scale, midpoint marked | Each dimension as a tendency, at the end the answers lean towards | Possible strengths and points to watch for that end; both ends shown for mid-range scores | None, deliberately | How to use the description in an interview or development conversation |
| Reasoning practice | Three counts | None beyond the count | Question types to practise | None | The reasoning for all 18 questions |

PDF export uses the browser's print dialog with a print stylesheet that removes navigation, controls
and sharing forms. This avoids a server-side PDF service holding sensitive reports. Past reports
remain available from the Assessment Center page for as long as they are retained.

## 7. Privacy, ethics and fairness in the product

| Requirement | Implementation |
| --- | --- |
| Informed consent | A full information page precedes the consent box; consent is checked on the server and stored with its date and text version |
| Purpose | Stated on every information page and report: self-understanding and career exploration |
| Data minimisation | No identity stored with a sitting |
| Candidate control | Share and stop sharing per report; delete at any time |
| No recruiter access | No such route exists. The admin view shows a report only while shared, and repeats that it must not be used to accept, rank or refuse anyone. |
| No automated decisions | Nothing in the platform reads assessment results to rank, filter or score candidates |
| Appropriate use | Interests for exploration; personality for self-description; practice for familiarisation. None is presented as measuring fitness for a job. |
| Adults only | The candidate confirms being 18 or older before starting |

## 8. Operations

- After deploying this change for the first time, create the table once: `npx prisma db push`.
- `AUTH_SECRET` must be set: it signs the access cookie as well as the admin session.
- When O*NET publishes a new database release, re-check the occupation list and update the version
  named in the attribution (`src/assessments/onet-ip/content.ts`).
- Changing an item's wording, order or scoring changes the instrument. Bump its `version`, and for
  the O*NET instrument do not do it at all without a validation study.
