import type { Metadata } from "next";
import Link from "next/link";
import SubmitButton from "@/components/assessments/SubmitButton";
import AssessShell, { StatusBadge } from "@/components/assessments/AssessShell";
import { TestSources } from "@/components/assessments/TestSources";
import { prisma } from "@/lib/db";
import { myAssessmentCodes } from "@/lib/assess-access";
import { localePath, type Locale } from "@/lib/i18n";
import { ac } from "@/assessments/copy";
import { INSTRUMENTS, instrumentById, statusOf } from "@/assessments/registry";
import { openByCode } from "@/server/assessments";
import { canStart, orientationAccess } from "@/lib/orientation-access";

export function assessmentCenterMetadata(locale: Locale): Metadata {
  const c = ac(locale).center;
  return {
    title: c.metaTitle,
    description: c.metaDesc,
    alternates: {
      canonical: localePath(locale, "/assessments"),
      languages: { en: "/assessments", fr: "/fr/assessments", "x-default": "/assessments" },
    },
  };
}

type Mine = {
  code: string;
  instrument: string;
  status: string;
  answers: unknown;
  updatedAt: Date;
};

/**
 * The psychotechnical tests of professional orientation.
 *
 * Everyone sees the same list: each test's name, the instrument it is, and
 * its scientific sources. A test shows a start button only for an
 * orientation client whose order is paid and for whom the psychologist has
 * opened that test in the admin (and for the admin, to try it).
 */
export default async function AssessmentCenterPage({
  locale,
  searchParams,
}: {
  locale: Locale;
  searchParams: Promise<{ e?: string; deleted?: string }>;
}) {
  const c = ac(locale);
  const { e, deleted } = await searchParams;
  const access = await orientationAccess();
  const openCount = INSTRUMENTS.filter((i) => canStart(access, i.id)).length;

  // Only what this browser already holds a pass for. Nothing is listed by IP,
  // by account or by anything else that would identify a person.
  let mine: Mine[] = [];
  const codes = await myAssessmentCodes();
  if (codes.length) {
    try {
      mine = await prisma.assessmentSession.findMany({
        where: { code: { in: codes } },
        orderBy: { updatedAt: "desc" },
        select: { code: true, instrument: true, status: true, answers: true, updatedAt: true },
      });
    } catch {
      mine = [];
    }
  }

  const date = new Intl.DateTimeFormat(locale === "fr" ? "fr-FR" : "en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Africa/Tunis",
  });

  const banner =
    openCount > 0 ? (
      <div className="ac-open" role="status">
        <b>{c.lock.openTitle}</b> {access?.admin && !access.ref ? c.lock.openAdmin : c.lock.openBody}
      </div>
    ) : access?.ref ? (
      <div className="ac-open" role="status">
        <b>{c.lock.clientTitle}</b> {access.paid ? c.lock.clientWait : c.lock.clientPay}
      </div>
    ) : (
      <LockCard locale={locale} />
    );

  return (
    <AssessShell locale={locale}>
      <div className="eyebrow">{c.center.eyebrow}</div>
      <h1 className="serif ac-h1" style={{ maxWidth: "18ch" }}>
        {c.lock.h1}
      </h1>
      <p className="ac-lead">{c.lock.lead}</p>

      {banner}

      <section className="ac-cat">
        <div className="ac-tests">
          {INSTRUMENTS.map((i) => {
            const status = statusOf(i, locale);
            const open = canStart(access, i.id);
            return (
              <article className="card ac-test" key={i.id} data-open={open ? "true" : undefined}>
                <div className="ac-card-top">
                  <div>
                    <h2 className="serif ac-card-title">{i.title[locale]}</h2>
                    <p className="ac-card-official">{i.officialName}</p>
                  </div>
                  <StatusBadge status={status} label={c.status[status]} />
                </div>
                <TestSources meta={i} label={c.lock.sources} />
                <div className="ac-test-foot">
                  {open ? (
                    <Link href={localePath(locale, `/assessments/${i.slug}`)} className="btn btn-primary btn-block-sm">
                      {c.lock.start}
                    </Link>
                  ) : (
                    <span className="ac-test-lock">
                      <LockIcon />
                      {c.lock.withPsy}
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {(access || mine.length > 0) && (
        <section className="ac-cat" id="mine">
          <h2 className="serif ac-h2">{c.center.mineH}</h2>
          {deleted && (
            <p className="ac-ok" role="status" style={{ marginBottom: 14 }}>
              {c.center.deleted}
            </p>
          )}
          {mine.length === 0 ? (
            <p className="ac-cat-lead">{c.center.mineEmpty}</p>
          ) : (
            <div className="ac-rows">
              {mine.map((s) => {
                const meta = instrumentById(s.instrument);
                if (!meta) return null;
                const done = s.status === "COMPLETED";
                const answered =
                  s.answers && typeof s.answers === "object" ? Object.keys(s.answers as object).length : 0;
                return (
                  <div className="card ac-row" key={s.code}>
                    <div>
                      <div className="ac-row-title">{meta.title[locale]}</div>
                      <div className="ac-row-sub">
                        {s.code} · {date.format(s.updatedAt)}
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
                      <span className="badge">
                        {done
                          ? c.center.completed
                          : `${c.center.inProgress} · ${answered}/${meta.itemCount} ${c.center.answered}`}
                      </span>
                      <Link
                        href={localePath(
                          locale,
                          done ? `/assessments/report/${s.code}` : `/assessments/session/${s.code}`,
                        )}
                        className="btn btn-ghost"
                      >
                        {done ? c.center.viewReport : c.center.resume}
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* Someone who started a test on another device reopens it with its code. */}
      <section className="ac-cat ac-more">
        <details className="faq-item ac-fold" open={e === "code" || e === "slow"}>
          <summary>{c.center.codeH}</summary>
          <form action={openByCode} className="ac-fold-body">
            <input type="hidden" name="locale" value={locale} />
            <div className="ac-inline-form">
              <div>
                <label className="lbl" htmlFor="ac-code">
                  {c.center.codeLabel}
                </label>
                <input
                  id="ac-code"
                  name="code"
                  className="field"
                  placeholder="AS-7KQ2-M9XD"
                  autoComplete="off"
                  autoCapitalize="characters"
                  required
                  maxLength={20}
                />
              </div>
              <SubmitButton className="btn btn-primary btn-block-sm">{c.center.codeOpen}</SubmitButton>
            </div>
            {e === "code" && (
              <p className="ac-error" role="alert" style={{ marginTop: 12 }}>
                {c.center.codeBad}
              </p>
            )}
            {e === "slow" && (
              <p className="ac-error" role="alert" style={{ marginTop: 12 }}>
                {c.center.codeSlow}
              </p>
            )}
          </form>
        </details>
        <details className="faq-item ac-fold">
          <summary>{c.center.methodH}</summary>
          <div className="ac-fold-body">
            <ul className="ac-list" style={{ maxWidth: "72ch" }}>
              {c.center.method.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </div>
        </details>
      </section>
    </AssessShell>
  );
}

/** Shown to everyone who has not booked orientation. */
export function LockCard({ locale, compact = false }: { locale: Locale; compact?: boolean }) {
  const c = ac(locale);
  const Title = compact ? "h3" : "h2";
  return (
    <div className="ac-lock">
      <span className="ac-lock-icon">
        <LockIcon />
      </span>
      <div>
        <Title>{c.lock.title}</Title>
        <p>{c.lock.body}</p>
        <div className="ac-lock-actions">
          <Link href={localePath(locale, "/orientation/book")} className="btn btn-yellow">
            {c.lock.book}
          </Link>
          <Link href={localePath(locale, "/orientation")}>{c.lock.discover}</Link>
          <Link href={localePath(locale, "/status")}>{c.lock.booked}</Link>
        </div>
      </div>
    </div>
  );
}

export function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path
        d="M7 10.5V8a5 5 0 0 1 10 0v2.5M6 10.5h12a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-8.5a1 1 0 0 1 1-1zM12 15v2.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
