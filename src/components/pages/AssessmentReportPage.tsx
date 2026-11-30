import Link from "next/link";
import { redirect } from "next/navigation";
import SubmitButton from "@/components/assessments/SubmitButton";
import AssessShell, { StatusBadge } from "@/components/assessments/AssessShell";
import PrintButton from "@/components/assessments/PrintButton";
import ReportBody from "@/components/assessments/ReportBody";
import { prisma } from "@/lib/db";
import { canOpenAssessment } from "@/lib/assess-access";
import { isLocale, localePath, type Locale } from "@/lib/i18n";
import { ac } from "@/assessments/copy";
import { normalizeCode } from "@/assessments/code";
import { instrumentById, statusOf } from "@/assessments/registry";
import type { AssessmentResult } from "@/assessments/types";
import { deleteAssessment, shareWithCoach, shareWithMyOrientation, stopSharing } from "@/server/assessments";
import { orientationAccess } from "@/lib/orientation-access";

const LANGUAGE_NAME: Record<Locale, Record<Locale, string>> = {
  en: { en: "English", fr: "French" },
  fr: { en: "anglais", fr: "français" },
};

/**
 * A candidate's own report. Private to the browser that holds the pass,
 * never indexed, and carrying the three controls that keep it theirs:
 * save it, share it with their coach, delete it.
 */
export default async function AssessmentReportPage({
  locale,
  params,
  searchParams,
}: {
  locale: Locale;
  params: Promise<{ code: string }>;
  searchParams: Promise<{ share?: string; del?: string }>;
}) {
  const { code: raw } = await params;
  const { share, del } = await searchParams;
  const code = normalizeCode(decodeURIComponent(raw));
  const hub = localePath(locale, "/assessments?e=code#mine");
  if (!code || !(await canOpenAssessment(code))) redirect(hub);

  const session = await prisma.assessmentSession.findUnique({ where: { code } }).catch(() => null);
  if (!session) redirect(hub);
  if (session.status !== "COMPLETED" || !session.result) {
    redirect(localePath(locale, `/assessments/session/${code}`));
  }
  const meta = instrumentById(session.instrument);
  if (!meta) redirect(hub);

  const c = ac(locale);
  const result = session.result as unknown as AssessmentResult;
  const access = await orientationAccess();
  const mine = access?.paid ? access.ref : null;
  const taken: Locale = isLocale(session.locale) ? session.locale : "en";
  const status = statusOf(meta, taken);
  const title =
    result.kind === "riasec" ? c.riasec.h1 : result.kind === "bigfive" ? c.bigfive.h1 : c.reasoning.h1;
  const date = new Intl.DateTimeFormat(locale === "fr" ? "fr-FR" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Africa/Tunis",
  });

  return (
    <AssessShell locale={locale} narrow>
      <div className="eyebrow">
        {c.report.eyebrow} · {meta.officialName}
      </div>
      <h1 className="serif ac-h1">{title}</h1>
      <StatusBadge status={status} label={c.status[status]} />

      <dl className="ac-report-head">
        <div>
          <dt>{c.report.code}</dt>
          <dd style={{ fontFamily: "ui-monospace, monospace" }}>{session.code}</dd>
        </div>
        <div>
          <dt>{c.report.completed}</dt>
          <dd>{date.format(session.completedAt ?? session.updatedAt)}</dd>
        </div>
        <div>
          <dt>{c.report.language}</dt>
          <dd>{LANGUAGE_NAME[locale][taken]}</dd>
        </div>
        <div>
          <dt>{c.report.version}</dt>
          <dd style={{ wordBreak: "break-all" }}>{session.version}</dd>
        </div>
      </dl>

      <div className="ac-actions ac-no-print">
        <PrintButton label={c.report.pdf} />
        <a href="#share" className="btn btn-ghost btn-block-sm">
          {c.report.shareH}
        </a>
      </div>
      <p className="ac-small ac-no-print" style={{ margin: "8px 0 0" }}>
        {c.report.pdfNote}
      </p>

      <ReportBody meta={meta} result={result} locale={locale} />

      <section className="ac-section ac-no-print" id="share">
        <div className="card pad-card">
          <h2 className="serif ac-h2">{c.report.shareH}</h2>
          <p className="ac-p">{c.report.shareLead}</p>
          {share === "off" && (
            <p className="ac-ok" role="status" style={{ marginBottom: 12 }}>
              {c.report.shareOff}
            </p>
          )}
          {share === "bad" && (
            <p className="ac-error" role="alert" style={{ marginBottom: 12 }}>
              {c.report.shareBad}
            </p>
          )}
          {share === "slow" && (
            <p className="ac-error" role="alert" style={{ marginBottom: 12 }}>
              {c.report.shareSlow}
            </p>
          )}
          {session.sharedOrderRef ? (
            <form action={stopSharing} style={{ display: "grid", gap: 14 }}>
              <input type="hidden" name="locale" value={locale} />
              <input type="hidden" name="code" value={session.code} />
              <p className="ac-ok" role="status">
                {c.report.shareOn(session.sharedOrderRef)}
              </p>
              <div>
                <SubmitButton className="btn btn-ghost btn-block-sm">
                  {c.report.shareStop}
                </SubmitButton>
              </div>
            </form>
          ) : mine ? (
            <form action={shareWithMyOrientation} style={{ display: "grid", gap: 14 }}>
              <input type="hidden" name="locale" value={locale} />
              <input type="hidden" name="code" value={session.code} />
              <p className="ac-p" style={{ margin: 0 }}>
                {c.lock.shareMineLead(mine)}
              </p>
              <div>
                <SubmitButton className="btn btn-primary btn-block-sm">{c.lock.shareMine}</SubmitButton>
              </div>
            </form>
          ) : (
            <form action={shareWithCoach} style={{ display: "grid", gap: 14 }}>
              <input type="hidden" name="locale" value={locale} />
              <input type="hidden" name="code" value={session.code} />
              <div className="ac-inline-form">
                <div>
                  <label className="lbl" htmlFor="ac-ref">
                    {c.report.shareRef}
                  </label>
                  <input id="ac-ref" name="ref" className="field" placeholder="RC-ABC-234" autoComplete="off" required />
                </div>
                <div>
                  <label className="lbl" htmlFor="ac-email">
                    {c.report.shareEmail}
                  </label>
                  <input id="ac-email" name="email" type="email" className="field" autoComplete="email" required />
                </div>
              </div>
              <label className="ac-check">
                <input type="checkbox" name="agree" required />
                <span>{c.report.shareAgree}</span>
              </label>
              <div>
                <SubmitButton className="btn btn-primary btn-block-sm">
                  {c.report.shareBtn}
                </SubmitButton>
              </div>
            </form>
          )}
        </div>
      </section>

      <section className="ac-section ac-no-print" id="delete">
        <div className="card pad-card">
          <h2 className="serif ac-h2">{c.report.deleteH}</h2>
          <p className="ac-p">{c.report.deleteLead}</p>
          {del === "bad" && (
            <p className="ac-error" role="alert" style={{ marginBottom: 12 }}>
              {c.report.deleteBad}
            </p>
          )}
          <form action={deleteAssessment} style={{ display: "grid", gap: 14 }}>
            <input type="hidden" name="locale" value={locale} />
            <input type="hidden" name="code" value={session.code} />
            <label className="ac-check">
              <input type="checkbox" required />
              <span>{c.report.deleteConfirm}</span>
            </label>
            <div>
              <SubmitButton className="btn btn-danger btn-block-sm">
                {c.report.deleteBtn}
              </SubmitButton>
            </div>
          </form>
        </div>
      </section>

      <section className="ac-section ac-no-print" style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
        <Link href={localePath(locale, "/assessments")} className="btn btn-ghost btn-block-sm">
          {c.report.again}
        </Link>
        <span className="ac-small">{c.report.talk}</span>
        <Link href={localePath(locale, "/book")} className="ac-link" style={{ fontSize: 15, fontWeight: 600 }}>
          {c.report.talkCta}
        </Link>
      </section>
    </AssessShell>
  );
}
