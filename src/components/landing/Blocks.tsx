import Link from "next/link";
import { FOUNDER, STUDENT_OFFER } from "@/lib/brand";
import { BookButton } from "@/components/BookCta";
import { Arrow } from "@/components/landing/HeroStage";
import { CountUp, Reveal } from "@/components/landing/Motion";
import { localePath, t, type Locale } from "@/lib/i18n";
import { landing } from "@/lib/landing";
import { services } from "@/lib/services";

/**
 * The building blocks the home page and the two service pages share, so a
 * pack card or the founder block looks the same wherever it appears.
 */

export function Head({
  k,
  title,
  em,
  sub,
  dark = false,
}: {
  k: string;
  title: string;
  em?: string;
  sub?: string;
  dark?: boolean;
}) {
  return (
    <Reveal className={`lp-head${dark ? " lp-head-dark" : ""}`}>
      <span className="lp-k">{k}</span>
      <h2 className="lp-h2">
        {title} {em && <em>{em}</em>}
      </h2>
      {sub && <p className="lp-lead">{sub}</p>}
    </Reveal>
  );
}

/** Three line marks for the assurance row: a shield, a clock and a hand. */
function AssureIcon({ i }: { i: number }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      {i === 0 && <path {...common} d="M12 3l7 3v5.5c0 4.2-2.9 7.6-7 9-4.1-1.4-7-4.8-7-9V6l7-3z M9 12l2 2 4-4" />}
      {i === 1 && <path {...common} d="M12 4a8 8 0 1 1 0 16 8 8 0 0 1 0-16z M12 7.5V12l3 2" />}
      {i === 2 && <path {...common} d="M4 13V7.5a1.5 1.5 0 0 1 3 0V12V5a1.5 1.5 0 0 1 3 0v7V6a1.5 1.5 0 0 1 3 0v6V8.5a1.5 1.5 0 0 1 3 0V15a5 5 0 0 1-5 5h-1.2a5 5 0 0 1-3.9-1.9L4 15z" />}
    </svg>
  );
}

/** The comparison as a grid of marks: filled where it can, hollow where it cannot. */
export function Matrix({ locale }: { locale: Locale }) {
  const c = t(locale).human;
  return (
    <div className="matrix" role="table" aria-label={`${c.aiTitle} / ${c.usTitle}`}>
      <div className="matrix-head" role="row">
        <span role="columnheader" />
        <span role="columnheader">{c.aiTitle}</span>
        <span role="columnheader" className="matrix-us">{c.usTitle}</span>
      </div>
      {c.matrix.map((r) => (
        <div className="matrix-row" key={r.row} role="row">
          <span role="cell">{r.row}</span>
          <span role="cell" className="matrix-cell">
            <i className={r.ai ? "dot dot-on" : "dot"} aria-hidden="true" />
            <em className="sr-only">{r.ai ? "yes" : "no"}</em>
          </span>
          <span role="cell" className="matrix-cell">
            <i className={r.us ? "dot dot-on dot-us" : "dot"} aria-hidden="true" />
            <em className="sr-only">{r.us ? "yes" : "no"}</em>
          </span>
        </div>
      ))}
    </div>
  );
}

/** The three preparation packs, the student offer and the three assurances. */
export function PackGrid({ locale }: { locale: Locale }) {
  const c = t(locale);
  const l = landing(locale);
  const book = localePath(locale, "/book");
  return (
    <>
      <div className="lp-packs">
        {c.packs.list.map((pack, i) => (
          <Reveal
            as="article"
            key={pack.key}
            id={pack.key === "INTERVIEW" ? "interview" : undefined}
            className={`lp-pack${pack.featured ? " lp-pack-on" : ""}`}
            delay={i * 70}
          >
            <div className="lp-pack-top">
              <span className="lp-k">{pack.number}</span>
              {pack.featured && <span className="lp-flag">{c.packs.bestValue}</span>}
            </div>
            <h3 className="lp-pack-title">{pack.title}</h3>
            <p className="lp-pack-for">{pack.forWho}</p>
            <div className="lp-price">
              <b>{pack.price}</b>
              <span>dt</span>
              {pack.duration && <em>{pack.duration}</em>}
            </div>
            <ul className="lp-ticks">
              {pack.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            {pack.key === "INTERVIEW" && (
              <Link href={localePath(locale, "/sample-report")} className="lp-textlink">
                {l.prepare.sample}
              </Link>
            )}
            <BookButton
              locale={locale}
              where="pack_card"
              pack={pack.key}
              variant={pack.featured ? "yellow" : "ghost"}
              className="lp-pack-go"
              label={pack.featured ? c.packs.chooseFeatured : c.packs.choose}
            />
          </Reveal>
        ))}
      </div>

      {STUDENT_OFFER.on && (
        <Reveal className="lp-student" id="students">
          <span className="lp-flag">{c.student.tag}</span>
          <div>
            <h3>{c.student.band}</h3>
            <p>{c.student.short}</p>
          </div>
          <Link href={`${book}?pack=FULL&student=1`} className="btn btn-primary btn-block-sm">
            {c.student.cta}
          </Link>
        </Reveal>
      )}

      <Reveal className="lp-assure">
        {c.packs.assure.map(([, title, body], i) => (
          <div className="lp-assure-item" key={title}>
            <span className="lp-assure-mark" aria-hidden="true">
              <AssureIcon i={i} />
            </span>
            <div>
              <p className="lp-assure-t">{title}</p>
              <p className="lp-assure-b">{body}</p>
            </div>
          </div>
        ))}
      </Reveal>
    </>
  );
}

/** The two services side by side, each leading to its own page. */
export function ServiceDoors({ locale }: { locale: Locale }) {
  const l = landing(locale);
  return (
    <div className="lp-paths">
      <Reveal as="article" className="lp-path">
        <span className="lp-k">{l.paths.prepare.k}</span>
        <h3 className="lp-path-title">{l.paths.prepare.title}</h3>
        <span className="lp-who">{l.paths.prepare.who}</span>
        <p className="lp-path-body">{l.paths.prepare.body}</p>
        <ul className="lp-chips">
          {l.paths.prepare.chips.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        <div className="lp-path-foot">
          <span className="lp-outcome">
            <small>{l.paths.prepare.outcomeK}</small>
            {l.paths.prepare.outcome}
          </span>
          <Link href={localePath(locale, "/prepare")} className="btn btn-primary lp-cta">
            {l.paths.prepare.cta}
            <Arrow />
          </Link>
        </div>
        {/* The whole card is a target, not only its button. */}
        <Link href={localePath(locale, "/prepare")} className="lp-path-hit" aria-hidden="true" tabIndex={-1} />
      </Reveal>

      <Reveal as="article" className="lp-path lp-path-ink" delay={90}>
        <span className="lp-k">{l.paths.orient.k}</span>
        <h3 className="lp-path-title">{l.paths.orient.title}</h3>
        <span className="lp-who">{l.paths.orient.who}</span>
        <p className="lp-path-body">{l.paths.orient.body}</p>
        <ul className="lp-chips">
          {l.paths.orient.chips.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        <div className="lp-path-foot">
          <span className="lp-outcome">
            <small>{l.paths.orient.outcomeK}</small>
            {l.paths.orient.outcome}
          </span>
          <Link href={localePath(locale, "/orientation")} className="btn btn-yellow lp-cta">
            {l.paths.orient.more}
            <Arrow />
          </Link>
        </div>
        <Link href={localePath(locale, "/orientation")} className="lp-path-hit" aria-hidden="true" tabIndex={-1} />
      </Reveal>
    </div>
  );
}

/** Who the candidate works with. The photo stays in colour. */
export function FounderBlock({ locale, body, cta }: { locale: Locale; body?: string; cta?: React.ReactNode }) {
  const c = t(locale);
  const l = landing(locale);
  return (
    <div className="lp-founder">
      <Reveal className="lp-founder-photo">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={FOUNDER.photo} alt={FOUNDER.name} width={520} height={620} loading="lazy" decoding="async" />
      </Reveal>
      <div>
        <Head k={l.founder.k} title={c.founder.h2} em={c.founder.h2em} sub={body ?? c.founder.bio[1]} />
        <ul className="lp-creds">
          {c.founder.credentials.map((cr) => (
            <li key={cr.title}>
              <b>{cr.title}</b>
              <span>{cr.org}</span>
            </li>
          ))}
        </ul>
        <div className="lp-row">
          {cta ?? <BookButton locale={locale} where="founder" label={c.founder.cta} variant="primary" />}
          <a href={FOUNDER.linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost btn-block-sm">
            LinkedIn
          </a>
        </div>
      </div>
    </div>
  );
}

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div>
      {items.map((f) => (
        <details key={f.q} className="faq-item">
          <summary>{f.q}</summary>
          <p className="faq-answer">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/** The way across to the other service, at the foot of each service page. */
export function SwitchCard({
  k,
  title,
  body,
  cta,
  href,
  dark = false,
}: {
  k: string;
  title: string;
  body: string;
  cta: string;
  href: string;
  dark?: boolean;
}) {
  return (
    <Reveal className={`sv-switch${dark ? " sv-switch-ink" : ""}`}>
      <div>
        <span className="lp-k">{k}</span>
        <h2 className="sv-switch-title">{title}</h2>
        <p>{body}</p>
      </div>
      <Link href={href} className={`btn ${dark ? "btn-yellow" : "btn-primary"} lp-cta`}>
        {cta}
        <Arrow />
      </Link>
    </Reveal>
  );
}

/** The counters band. */
export function Counters({ locale, label }: { locale: Locale; label: string }) {
  const l = landing(locale);
  return (
    <section className="lp-counters" aria-label={label}>
      <div className="wrap lp-counters-row">
        {l.counters.map((n) => (
          <div className="lp-counter" key={n.label}>
            <CountUp to={n.to} suffix={n.suffix} className="lp-counter-n" />
            <span className="lp-counter-l">{n.label}</span>
            {n.sub && <span className="lp-counter-s">{n.sub}</span>}
          </div>
        ))}
      </div>
    </section>
  );
}

/** The top of a service page: what it is, who runs it, and a way to act. */
export function ServiceHero({
  kicker,
  title,
  em,
  sub,
  who,
  actions,
  aside,
  tone = "prepare",
}: {
  kicker: string;
  title: string;
  em: string;
  sub: string;
  who: string;
  actions: React.ReactNode;
  aside: React.ReactNode;
  tone?: "prepare" | "orient";
}) {
  return (
    <section className={`sv-hero sv-hero-${tone}`}>
      <div className="wrap sv-hero-in">
        <div>
          <span className="lp-k">{kicker}</span>
          <h1 className="sv-h1">
            {title} <em>{em}</em>
          </h1>
          <p className="sv-sub">{sub}</p>
          <span className="lp-who sv-who">{who}</span>
          <div className="lp-ctas">{actions}</div>
        </div>
        <div className="sv-aside">{aside}</div>
      </div>
    </section>
  );
}

export function servicesCopy(locale: Locale) {
  return services(locale);
}
