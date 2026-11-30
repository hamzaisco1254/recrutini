import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import PrintButton from "@/components/assessments/PrintButton";
import { TestSources } from "@/components/assessments/TestSources";
import { prisma } from "@/lib/db";
import { BRAND, languageLabel } from "@/lib/brand";
import { prettyDate } from "@/lib/schedule";
import { trackedRefs } from "@/lib/track";
import { myAssessmentCodes } from "@/lib/assess-access";
import { localePath, type Locale } from "@/lib/i18n";
import { space } from "@/lib/space";
import { REPORT_FIELDS, readReport, spaceOpen } from "@/lib/orientation-space";
import { INSTRUMENTS } from "@/assessments/registry";

export function spaceMetadata(locale: Locale): Metadata {
  return { title: space(locale).metaTitle, robots: { index: false, follow: false } };
}

/**
 * A paid orientation client's own space: their session, the tests their
 * psychologist opened, and their final report once published.
 *
 * It opens in a browser that holds the pass for a paid orientation order,
 * which the private link /o/<token> hands out. Anyone else is told how to
 * get in, and sees nothing about anyone.
 */
export default async function SpacePage({
  locale,
  searchParams,
}: {
  locale: Locale;
  searchParams: Promise<{ e?: string }>;
}) {
  const s = space(locale);
  const { e } = await searchParams;

  const refs = await trackedRefs();
  let order = null;
  if (refs.length && !e) {
    try {
      const orders = await prisma.order.findMany({
        where: { ref: { in: refs }, pack: "ORIENTATION" },
        orderBy: { createdAt: "desc" },
        include: { booking: true },
      });
      order = orders.find((o) => spaceOpen(o)) ?? orders[0] ?? null;
    } catch {
      order = null;
    }
  }

  // Not in: a broken link, a closed order, or no link used yet.
  if (!order || !spaceOpen(order)) {
    const state = e === "invalid" ? "invalid" : e === "closed" || order ? "closed" : "none";
    const title = state === "invalid" ? s.invalidTitle : state === "closed" ? s.closedTitle : s.noneTitle;
    const body = state === "invalid" ? s.invalidBody : state === "closed" ? s.closedBody : s.noneBody;
    return (
      <Shell locale={locale}>
        <div className="eyebrow">{s.eyebrow}</div>
        <h1 className="serif sp-h1">{title}</h1>
        <p className="sp-lead">{body}</p>
        <div className="lp-row" style={{ marginTop: 24 }}>
          <Link href={localePath(locale, "/status")} className="btn btn-primary btn-block-sm">
            {s.openFile}
          </Link>
          <a href={`mailto:${BRAND.email}`} className="btn btn-ghost btn-block-sm">
            {s.contact}
          </a>
        </div>
      </Shell>
    );
  }

  // The sittings this browser holds, to show "continue" or "results".
  const codes = await myAssessmentCodes();
  const sittings = codes.length
    ? await prisma.assessmentSession
        .findMany({
          where: { code: { in: codes } },
          orderBy: { updatedAt: "desc" },
          select: { code: true, instrument: true, status: true },
        })
        .catch(() => [])
    : [];

  const report = readReport(order.orientationReport);
  const first = order.name.trim().split(/\s+/)[0] || order.name;
  const b = order.booking;
  const date = new Intl.DateTimeFormat(locale === "fr" ? "fr-FR" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Africa/Tunis",
  });

  return (
    <Shell locale={locale}>
      <div className="eyebrow ac-no-print">
        {s.eyebrow} · {order.ref}
      </div>
      <h1 className="serif sp-h1">{s.hello(first)}</h1>
      <p className="sp-lead ac-no-print">{s.lead}</p>

      {/* Session */}
      {b && (
        <section className="card pad-card sp-card ac-no-print">
          <h2 className="serif sp-h2">{s.sessionH}</h2>
          <p className="sp-session">
            <b>
              {prettyDate(b.date, locale)}, {b.time}
            </b>{" "}
            · {languageLabel(b.language)} · {BRAND.tzLabel}
          </p>
          {b.meetingUrl && b.status === "CONFIRMED" ? (
            <a className="btn btn-primary btn-block-sm" href={b.meetingUrl} target="_blank" rel="noreferrer">
              {s.join}
            </a>
          ) : (
            <p className="sp-muted">{s.sessionPending}</p>
          )}
        </section>
      )}

      {/* Tests */}
      <section className="card pad-card sp-card ac-no-print">
        <h2 className="serif sp-h2">{s.testsH}</h2>
        <p className="sp-muted">{s.testsLead}</p>
        <ul className="ft-list">
          {INSTRUMENTS.map((inst) => {
            const open = order.approvedTests.includes(inst.id);
            const mine = sittings.find((x) => x.instrument === inst.id);
            const done = mine?.status === "COMPLETED";
            return (
              <li key={inst.id} className="ft-item" data-state={open ? "open" : "wait"}>
                <div className="ft-head">
                  <div>
                    <b>{inst.title[locale]}</b>
                    <span>{inst.officialName}</span>
                  </div>
                  {!open ? (
                    <span className="ft-state">{s.closed}</span>
                  ) : mine ? (
                    <Link
                      href={localePath(locale, done ? `/assessments/report/${mine.code}` : `/assessments/session/${mine.code}`)}
                      className={`btn ${done ? "btn-ghost" : "btn-primary"}`}
                    >
                      {done ? s.results : s.resume}
                    </Link>
                  ) : (
                    <Link href={`${localePath(locale, `/assessments/${inst.slug}`)}#start`} className="btn btn-primary">
                      {s.start}
                    </Link>
                  )}
                </div>
                <TestSources meta={inst} label={s.sources} />
              </li>
            );
          })}
        </ul>
      </section>

      {/* Final report */}
      <section className="card pad-card sp-card sp-report" id="report">
        <div className="sp-report-head">
          <h2 className="serif sp-h2" style={{ margin: 0 }}>
            {s.reportH}
          </h2>
          {report.published && (
            <span className="ac-no-print">
              <PrintButton label={s.print} />
            </span>
          )}
        </div>
        {report.published ? (
          <>
            {report.publishedAt && (
              <p className="sp-muted" style={{ marginTop: 6 }}>
                {s.reportDate(date.format(new Date(report.publishedAt)))}
              </p>
            )}
            {REPORT_FIELDS.filter((f) => report[f]?.trim()).map((f) => (
              <div className="sp-section" key={f}>
                <h3>{s.sections[f]}</h3>
                <p>{report[f]}</p>
              </div>
            ))}
          </>
        ) : (
          <p className="sp-muted" style={{ marginTop: 10 }}>
            {s.reportWaiting}
          </p>
        )}
      </section>

      <p className="sp-note ac-no-print">
        {s.privateNote}{" "}
        <Link href={localePath(locale, `/status/${order.ref}`)} className="lp-textlink" style={{ display: "inline" }}>
          {s.fileLink}
        </Link>
      </p>
    </Shell>
  );
}

function Shell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <div style={{ minHeight: "100vh", background: "#F7F6F2" }}>
      <div className="ac-no-print">
        <SiteHeader locale={locale} />
      </div>
      <main className="wrap sp-main">{children}</main>
      <div className="ac-no-print">
        <SiteFooter locale={locale} />
      </div>
    </div>
  );
}
