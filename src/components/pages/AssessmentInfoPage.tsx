import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SubmitButton from "@/components/assessments/SubmitButton";
import AssessShell, { StatusBadge } from "@/components/assessments/AssessShell";
import { References } from "@/components/assessments/ReportBody";
import { localePath, type Locale } from "@/lib/i18n";
import { ac } from "@/assessments/copy";
import { adminLocale, instrumentBySlug, statusOf } from "@/assessments/registry";
import { startAssessment } from "@/server/assessments";
import { canStart, orientationAccess } from "@/lib/orientation-access";
import { TestSources } from "@/components/assessments/TestSources";
import { LockCard } from "@/components/pages/AssessmentCenterPage";

export function assessmentInfoMetadata(locale: Locale, slug: string): Metadata {
  const meta = instrumentBySlug(slug);
  if (!meta) return {};
  return {
    title: `${meta.title[locale]} · ${ac(locale).center.metaTitle}`,
    description: meta.summary[locale],
    alternates: {
      canonical: localePath(locale, `/assessments/${slug}`),
      languages: {
        en: `/assessments/${slug}`,
        fr: `/fr/assessments/${slug}`,
        "x-default": `/assessments/${slug}`,
      },
    },
  };
}

/**
 * Everything a candidate is entitled to know before answering a single item:
 * what the instrument measures, where its evidence comes from, what this
 * language version can claim, and what happens to the answers. The consent
 * box sits after all of it, not before.
 */
export default async function AssessmentInfoPage({
  locale,
  params,
  searchParams,
}: {
  locale: Locale;
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ e?: string }>;
}) {
  const { slug } = await params;
  const { e } = await searchParams;
  const meta = instrumentBySlug(slug);
  if (!meta) notFound();
  const c = ac(locale);
  const status = statusOf(meta, locale);
  const open = canStart(await orientationAccess(), meta.id);
  // True when the items do not exist in the language of this page.
  const otherLanguage = adminLocale(meta, locale) !== locale;

  return (
    <AssessShell locale={locale} narrow>
      <Link href={localePath(locale, "/assessments")} className="ac-small">
        ← {c.info.back}
      </Link>
      <h1 className="serif ac-h1">{meta.title[locale]}</h1>
      {!open ? (
        <>
          <p className="ac-card-official" style={{ marginTop: 6 }}>
            {meta.officialName} · {meta.developer}
          </p>
          <section className="ac-section">
            <TestSources meta={meta} label={c.lock.sources} />
          </section>
          <section className="ac-section" id="start">
            {e === "locked" && (
              <p className="ac-error" role="alert" style={{ marginBottom: 14 }}>
                {c.lock.locked}
              </p>
            )}
            <LockCard locale={locale} compact />
          </section>
          {meta.attribution && <p className="ac-attrib">{meta.attribution[locale]}</p>}
        </>
      ) : (
        <>
      <p className="ac-lead">{meta.summary[locale]}</p>

      <dl className="ac-facts">
        <div className="ac-fact">
          <dt>{c.info.official}</dt>
          <dd>{meta.officialName}</dd>
        </div>
        <div className="ac-fact">
          <dt>{c.info.developer}</dt>
          <dd>{meta.developer}</dd>
        </div>
        <div className="ac-fact">
          <dt>{c.info.count}</dt>
          <dd>{c.info.countValue(meta.itemCount)}</dd>
        </div>
        <div className="ac-fact">
          <dt>{c.info.time}</dt>
          <dd>{c.info.timeValue(meta.minutes)}</dd>
        </div>
      </dl>

      <section className="ac-section">
        <h2 className="serif ac-h2">{c.info.statusH}</h2>
        <StatusBadge status={status} label={c.status[status]} />
        {otherLanguage && (
          <span className="badge" style={{ marginLeft: 8 }}>
            {c.info.englishOnly}
          </span>
        )}
        <div
          className="ac-note"
          data-tone={status === "validated" && !otherLanguage ? undefined : "warn"}
          style={{ marginTop: 14 }}
        >
          {meta.validationNote[locale]}
        </div>
        {locale !== "en" && !otherLanguage && meta.validation.en === "validated" && (
          <p className="ac-p" style={{ marginTop: 12 }}>
            <a href={`/assessments/${meta.slug}?lang=en`} className="ac-link">
              {c.info.otherLang}
            </a>
          </p>
        )}
      </section>

      <Block title={c.info.measuresH} items={meta.measures[locale]} />
      <Block title={c.info.usefulH} items={meta.useful[locale]} />

      {/* The rest is one tap away. The limits stay open: they are what the
          consent box below refers to. */}
      <section className="ac-section ac-more">
        <Fold title={c.info.limitsH} open>
          <List items={meta.limitations[locale]} />
        </Fold>
        <Fold title={c.info.populationH}>
          <p className="ac-p">{meta.population[locale]}</p>
        </Fold>
        <Fold title={c.info.privacyH}>
          <List items={c.info.privacy} />
        </Fold>
        {meta.references.length > 0 && (
          <Fold title={c.info.refsH}>
            <References meta={meta} />
          </Fold>
        )}
        <Fold title={c.info.licenceH}>
          <p className="ac-p">{meta.licence[locale]}</p>
        </Fold>
      </section>

      {meta.modifications && (
        <section className="ac-section" id="modifications">
          <h2 className="serif ac-h2">{c.info.modsH}</h2>
          <ul className="ac-list" style={{ fontSize: 14.5 }}>
            {meta.modifications[locale].map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </section>
      )}

      <section className="ac-section" id="start">
        <form action={startAssessment} className="card pad-card" style={{ display: "grid", gap: 18 }}>
          <input type="hidden" name="locale" value={locale} />
          <input type="hidden" name="slug" value={meta.slug} />
          <h2 className="serif ac-h2" style={{ margin: 0 }}>
            {c.info.startH}
          </h2>
          <label className="ac-check">
            <input type="checkbox" name="consent" required />
            <span>{c.info.consent}</span>
          </label>
          {e === "consent" && (
            <p className="ac-error" role="alert">
              {c.info.consentMissing}
            </p>
          )}
          {e === "server" && (
            <p className="ac-error" role="alert">
              {c.info.serverError}
            </p>
          )}
          <div>
            <SubmitButton className="btn btn-primary btn-lg btn-block-sm">
              {c.info.start}
            </SubmitButton>
          </div>
          <p className="ac-small" style={{ margin: 0 }}>
            {c.info.age}
          </p>
        </form>
      </section>

      {meta.attribution && <p className="ac-attrib">{meta.attribution[locale]}</p>}
        </>
      )}
    </AssessShell>
  );
}

function Fold({ title, open = false, children }: { title: string; open?: boolean; children: React.ReactNode }) {
  return (
    <details className="faq-item ac-fold" open={open}>
      <summary>{title}</summary>
      <div className="ac-fold-body">{children}</div>
    </details>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="ac-list">
      {items.map((x) => (
        <li key={x}>{x}</li>
      ))}
    </ul>
  );
}

function Block({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="ac-section">
      <h2 className="serif ac-h2">{title}</h2>
      <ul className="ac-list">
        {items.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
    </section>
  );
}
