# Recrutini

HR services platform: CV optimization, LinkedIn optimization, mock interviews and the full pack.
Public site with booking for visitors, private dashboard for the admin.

Built with Next.js 16 (App Router), Prisma and Neon Postgres, in English and French (`/` and `/fr`). Deploys to Vercel.

## What it does

**Visitor (no account needed)**

- Landing page with the four packs.
- `/book` — choose a pack, pick a date and time for the interview (real availability, taken slots
  greyed out, minimum notice enforced), choose EN or FR, leave contact details, CV link, LinkedIn,
  job posting and notes.
- Gets a reference code, for example `RC-ABC-234`.
- `/status/RC-ABC-234` — live state of their file: payment status, session date, meeting link once
  confirmed, and the feedback report once published.

**Admin (that's you)**

- `/admin/login` — email and password from environment variables.
- `/admin/orders` — every order and booking, filters for awaiting payment / upcoming sessions /
  in progress / delivered, one-click **Mark paid** (which also confirms the session).
- `/admin/orders/<id>` — full detail, change status and payment, internal notes, move or cancel a
  session, add the meeting link, and write the feedback report (five competency scores, what landed
  well, what to fix, a rewritten answer, links to the recording and PDF). Publishing the report makes
  it visible on the client's status page.
- `/admin/schedule` — weekly availability per day, how far ahead slots are visible, minimum notice,
  blocked days, and the payment instructions shown to clients.

Payment is offline: bank transfer, D17 or cash. Nothing is charged online; you mark orders as paid.

## Assessment Center

`/assessments` and `/fr/assessments`: the assessments included in the professional orientation service. Anyone can see each test's name and scientific sources. A test can be started only by an orientation client whose order is paid and for whom the psychologist has ticked that test on the order's admin page (`Order.approvedTests`), or by the admin; checked in `src/lib/orientation-access.ts`. Orientation is booked with its own form at `/orientation/book`.

| Module | Instrument | Status shown to candidates |
| --- | --- | --- |
| Career interests | O*NET® Interest Profiler Short Form, 60 items | Validated instrument. Items in English only, with a French interface and report |
| Personality | IPIP-NEO-120, 120 items | English: validated instrument. French: adaptation, not yet validated |
| Reasoning practice | 18 original Recrutini items | Experimental practice, not a test |
| Professional situations | none | In development, not offered |

The reasoning behind every choice is in `docs/assessment-center/`:

- `01-scientific-audit.md`: each instrument considered, its evidence, its licence, and its status.
- `02-technical-specification.md`: architecture, database, scoring rules, report contents.
- `03-validation-roadmap.md`: what must happen before anything else is released.

How it is built:

- Everything lives in `src/assessments/`. One folder per instrument (items, scoring, interpretation
  content) plus one entry in `registry.ts`. Adding or removing an instrument is those two steps.
- A sitting is one row in `AssessmentSession`. It holds no name, email or phone. The candidate holds a
  private code (`AS-XXXX-XXXX`) and the browser a signed pass; nothing else opens a result.
- Scoring runs on the server only. The reasoning answer key (`reasoning/key.ts`) is `server-only` and
  never reaches the browser before a report exists.
- Results are raw scores. No percentile and no comparison with other people is shown, because no norm
  sample fits Tunisian candidates.
- A candidate can share a report with the coach on their own order (it then appears on that order in
  the admin), withdraw the share, or delete the result. The daily cron deletes results 12 months after
  completion and unfinished sittings after 30 days.
- Assessments are for adults: the candidate confirms being 18 or older before starting.

Rules that must survive future edits:

- Never mark a translation or a Recrutini-written exercise as `validated` in `registry.ts`, and never
  quote a reliability or validity figure that was not read in its source. A test enforces the first.
- Changing an item's wording, order or scoring changes the instrument: bump its `version`.
- **Do not translate, reword, reorder or drop the O*NET items.** Under the O*NET Tools Developer
  License a translation is adapted material, and a validation study is required before it is released.
  That is why the interest inventory exists in English only.
- The O*NET notice must stay on every page that shows O*NET content, on the first screen of the
  sitting and in this file (licence condition).
- Do not add items from a commercial test (JVIS, SDS, Strong, Raven's and so on) without a licence.

O*NET notice: this product includes information from the O*NET Career Exploration Tools by the U.S.
Department of Labor, Employment and Training Administration (USDOL/ETA). Used under the O*NET Tools
Developer License. This product includes information from the O*NET 31.0 Database by USDOL/ETA. Used
under the CC BY 4.0 license. O*NET® is a trademark of USDOL/ETA. Recrutini has modified all or some
of this information. USDOL/ETA has not approved, endorsed, or tested these modifications. See
"Modifications and disclaimers" on `/assessments/career-interests`.

After pulling this change, create the new table once with `npx prisma db push`. Run the scoring tests
with `npm test`.

## Deploying to Vercel

1. **Create the database.** In the Vercel dashboard, go to **Storage → Create Database → Neon
   (Postgres)** and attach it to this project. Vercel injects `DATABASE_URL` and the other Neon
   variables automatically. Add `DIRECT_URL` yourself, set to the **unpooled** connection string Neon
   shows (same URL without `-pooler`).

2. **Set the remaining environment variables** in Project → Settings → Environment Variables:

   | Variable         | Value                                                        |
   | ---------------- | ------------------------------------------------------------ |
   | `DATABASE_URL`   | Neon pooled connection string (usually set by the integration) |
   | `DIRECT_URL`     | Neon unpooled connection string                              |
   | `ADMIN_EMAIL`    | your login email                                             |
   | `ADMIN_PASSWORD` | a long password you choose                                   |
   | `AUTH_SECRET`    | random string, `openssl rand -base64 32`                     |

3. **Deploy.** Import the repository into Vercel and deploy. The build runs `prisma generate`
   automatically.

4. **Create the tables.** Once, from your machine with the same `DATABASE_URL` and `DIRECT_URL` in a
   local `.env`:

   ```bash
   npm install
   npx prisma db push
   ```

5. Open `/admin/login`, sign in, and set your availability under **Availability & payment**.

## Running locally

```bash
cp .env.example .env      # fill in the values
npm install
npx prisma db push
npm run dev               # http://localhost:3000
```

## Notes

- All times are handled in `Africa/Tunis`.
- Reference codes use an unambiguous alphabet (no I, O, 0, 1) so they are easy to read over the phone.
- Prices live in `src/lib/brand.ts`. Change them there and they update on the site and in new orders.
- There is no email sending yet. When you want confirmation emails, Resend plugs into the
  `submitBooking` and `markPaid` actions in about twenty lines.

## Running locally

```bash
npm install
cp .env.example .env        # fill in DATABASE_URL, DIRECT_URL, ADMIN_*, AUTH_SECRET
npx prisma migrate deploy   # or `npx prisma db push` on a fresh database
npm run dev
```

Every secret lives in environment variables; see `.env.example` for the full list (database, admin
login, session secret, Gmail or Resend for transactional email, `CRON_SECRET`, optional
`NEXT_PUBLIC_WHATSAPP` and `NEXT_PUBLIC_GSC_VERIFICATION`). Nothing sensitive is committed.
