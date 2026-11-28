import type { Metadata } from "next";
import Link from "next/link";
import SubmitButton from "@/components/assessments/SubmitButton";
import AssessShell, { StatusBadge } from "@/components/assessments/AssessShell";
import { prisma } from "@/lib/db";
import { myAssessmentCodes } from "@/lib/assess-access";
import { localePath, type Locale } from "@/lib/i18n";
import { ac } from "@/assessments/copy";
import {
  CATEGORIES,
  INSTRUMENTS,
  SITUATIONS_PENDING,
  adminLocale,
  instrumentById,
  statusOf,
} from "@/assessments/registry";
import { openByCode } from "@/server/assessments";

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

export default async function AssessmentCenterPage({
  locale,
  searchParams,
}: {
  locale: Locale;
  searchParams: Promise<{ e?: string; deleted?: string }>;
}) {
  const c = ac(locale);
  const { e, deleted } = await searchParams;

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

  return (
    <AssessShell locale={locale}>
      <div className="eyebrow">{c.center.eyebrow}</div>
      <h1 className="serif ac-h1" style={{ maxWidth: "18ch" }}>
        {c.center.h1}
      </h1>
      <p className="ac-lead">{c.center.lead}</p>

      <div className="ac-principles">
        {c.center.principles.map(([k, v]) => (
          <div className="ac-principle" key={k}>
            <b>{k}</b>
            <span>{v}</span>
          </div>
        ))}
      </div>

      {CATEGORIES.map((cat) => {
        const list = INSTRUMENTS.filter((i) => i.category === cat.id);
        return (
          <section className="ac-cat" key={cat.id} id={cat.id}>
            <h2 className="serif ac-h2">{cat.title[locale]}</h2>
            <p className="ac-cat-lead">{cat.lead[locale]}</p>

            {list.map((i) => (
              <article className="card ac-card" key={i.id}>
                <div className="ac-card-top">
                  <div>
                    <h3 className="serif ac-card-title">{i.title[locale]}</h3>
                    <p className="ac-card-official">{i.officialName}</p>
                  </div>
                  <StatusBadge status={statusOf(i, locale)} label={c.status[statusOf(i, locale)]} />
                </div>
                <p className="ac-p" style={{ margin: 0 }}>
                  {i.summary[locale]}
                </p>
                <div className="ac-meta">
                  <span className="badge">
                    {i.itemCount} {c.center.items}
                  </span>
                  <span className="badge">
                    {c.center.about} {i.minutes} {c.center.minutes}
                  </span>
                  {adminLocale(i, locale) !== locale && <span className="badge">{c.info.englishOnly}</span>}
                </div>
                <div>
                  <Link href={localePath(locale, `/assessments/${i.slug}`)} className="btn btn-primary btn-block-sm">
                    {c.center.open}
                  </Link>
                </div>
              </article>
            ))}

            {list.length === 0 && cat.id === "situations" && (
              <div className="card ac-card ac-pending">
                <h3 className="ac-h3" style={{ margin: 0 }}>
                  {SITUATIONS_PENDING[locale].title}
                </h3>
                <p className="ac-p" style={{ margin: 0 }}>
                  {SITUATIONS_PENDING[locale].body}
                </p>
                <ul className="ac-list" style={{ fontSize: 15 }}>
                  {SITUATIONS_PENDING[locale].steps.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        );
      })}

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

        <form action={openByCode} className="card pad-card" style={{ marginTop: 18 }}>
          <input type="hidden" name="locale" value={locale} />
          <h3 className="ac-h3">{c.center.codeH}</h3>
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
            <SubmitButton className="btn btn-primary btn-block-sm">
              {c.center.codeOpen}
            </SubmitButton>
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
      </section>

      <section className="ac-cat ac-more">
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
