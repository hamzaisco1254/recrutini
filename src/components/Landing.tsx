import Link from "next/link";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import { BRAND, FOUNDER, STUDENT_OFFER } from "@/lib/brand";
import { prisma } from "@/lib/db";
import ReviewCard, { Stars, type PublicReview } from "@/components/ReviewCard";
import { AskFirst, BookButton, StickyBookBar } from "@/components/BookCta";
import { PlayButton } from "@/components/PromoVideo";
import ContactForm from "@/components/ContactForm";
import HeroStage, { Arrow } from "@/components/landing/HeroStage";
import { CountUp, Reveal } from "@/components/landing/Motion";
import { faqJsonLd } from "@/lib/seo";
import { localePath, t, type Locale } from "@/lib/i18n";
import { landing } from "@/lib/landing";

/**
 * The landing page, once, for both languages.
 *
 * It is organised around the one question a visitor arrives with: do I know
 * the job I want, or not? Two services answer it, preparation with a recruiter
 * and orientation with a work psychologist, and everything on the page hangs
 * off one or the other. Each idea is said once and briefly; detail lives
 * behind a link or in the FAQ.
 *
 * Short structural copy comes from lib/landing.ts. Packs, FAQ, reviews and
 * the contact form keep using the site dictionary, so there is one source for
 * anything that also appears elsewhere.
 */

function Head({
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
function Matrix({ locale }: { locale: Locale }) {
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

export default async function Landing({ locale }: { locale: Locale }) {
  const c = t(locale);
  const l = landing(locale);
  const book = localePath(locale, "/book");
  const orientation = c.packs.orientation;

  let reviews: PublicReview[] = [];
  try {
    reviews = await prisma.review.findMany({
      where: { status: "PUBLISHED" },
      orderBy: { createdAt: "desc" },
      take: 3,
      select: { id: true, name: true, role: true, rating: true, body: true, verified: true, createdAt: true },
    });
  } catch {
    reviews = [];
  }
  const average =
    reviews.length > 0
      ? Math.round((reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length) * 10) / 10
      : null;

  return (
    <div className="lp">
      <SiteHeader locale={locale} reviewsOnPage={reviews.length > 0} />
      <main>
        {/* 1. Two lines, two doors */}
        <HeroStage copy={l.hero}>
          <PlayButton locale={locale} variant="light" />
        </HeroStage>

        {/* 2. Four figures the site can stand behind */}
        <section className="lp-counters" aria-label={c.proof.leadStrong}>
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

        {/* 3. The choice */}
        <section className="wrap lp-sec" id="services">
          <Head k={l.paths.kicker} title={l.paths.title} />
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
                <span className="lp-path-price">{l.paths.prepare.from}</span>
                <a href="#prepare" className="btn btn-primary lp-cta">
                  {l.paths.prepare.cta}
                  <Arrow />
                </a>
              </div>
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
                <span className="lp-path-price">{l.paths.orient.price}</span>
                <span className="lp-path-actions">
                  <a href="#orientation" className="lp-textlink">
                    {l.paths.orient.more}
                  </a>
                  <BookButton locale={locale} where="paths" pack="ORIENTATION" label={l.paths.orient.cta} className="lp-cta" />
                </span>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 4. Preparation: the three packs */}
        <section className="wrap lp-sec" id="prepare">
          <span id="packs" className="lp-anchor" />
          <Head k={l.prepare.k} title={l.prepare.title} sub={l.prepare.sub} />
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
        </section>

        {/* 5. Orientation: the session, the assessments, the follow-up */}
        <section className="lp-orient-band" id="orientation">
          <div className="wrap lp-orient">
            <div>
              <Head k={l.orient.k} title={l.orient.title} sub={l.orient.sub} />
              <ol className="lp-steps">
                {l.orient.steps.map((s, i) => (
                  <Reveal as="li" key={s.n} delay={i * 80}>
                    <span className="lp-step-n">{s.n}</span>
                    <div>
                      <h3>{s.title}</h3>
                      <p>{s.body}</p>
                    </div>
                  </Reveal>
                ))}
              </ol>
              <p className="lp-honest">{l.orient.honest}</p>
            </div>

            <Reveal as="article" className="lp-ticket" delay={120}>
              <span className="lp-k">{orientation.title}</span>
              <div className="lp-price lp-price-xl">
                <b>
                  <CountUp to={orientation.price} duration={1100} />
                </b>
                <span>dt</span>
              </div>
              <p className="lp-ticket-inc">{l.orient.includes}</p>
              <ul className="lp-ticks">
                {orientation.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <BookButton locale={locale} where="orientation" pack="ORIENTATION" label={l.orient.cta} className="lp-pack-go" />
              <Link href={localePath(locale, "/assessments")} className="lp-textlink lp-textlink-light">
                {l.orient.explore}
                <Arrow />
              </Link>
            </Reveal>
          </div>
        </section>

        {/* 6. How booking works, in three moves */}
        <section className="wrap lp-sec" id="process">
          <Head k={l.process.k} title={l.process.title} />
          <div className="lp-process">
            {c.process.steps.map((s, i) => (
              <Reveal key={s.n} className="lp-process-item" delay={i * 70}>
                <span className="lp-step-n">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </Reveal>
            ))}
          </div>
          <div className="lp-row">
            <BookButton locale={locale} where="process" label={c.hero.cta} variant="primary" />
            <AskFirst where="process" locale={locale} />
          </div>
        </section>

        {/* 7. Why a person and not a tool */}
        <section className="band-ink lp-human" id="why">
          <div className="wrap lp-sec">
            <Head k={l.human.k} title={c.human.h2} em={c.human.h2em} dark />
            <Matrix locale={locale} />
            <div className="human-verdict">
              <p className="serif">{c.human.verdict}</p>
              <BookButton locale={locale} where="human" pack="INTERVIEW" label={c.human.cta} variant="yellow" />
            </div>
          </div>
        </section>

        {/* 8. What candidates say, once there are candidates to say it */}
        {reviews.length > 0 && (
          <section className="wrap lp-sec" id="reviews">
            <div className="lp-head-row">
              <Head k={c.reviews.h2} title={c.reviews.sub} />
              {average !== null && (
                <div className="reviews-avg">
                  <Stars value={Math.round(average)} locale={locale} />
                  <span>{average.toFixed(1)} / 5</span>
                </div>
              )}
            </div>
            <div className="review-grid">
              {reviews.map((r) => (
                <ReviewCard key={r.id} review={r} locale={locale} />
              ))}
            </div>
            <div className="lp-row">
              <Link href={localePath(locale, "/reviews")} className="btn btn-ghost btn-block-sm">
                {c.reviews.readAll}
              </Link>
            </div>
          </section>
        )}

        {/* 9. Who you work with */}
        <section className="wrap lp-sec" id="founder">
          <div className="lp-founder">
            <Reveal className="lp-founder-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={FOUNDER.photo} alt={FOUNDER.name} width={520} height={620} loading="lazy" decoding="async" />
            </Reveal>
            <div>
              <Head k={l.founder.k} title={c.founder.h2} em={c.founder.h2em} sub={c.founder.bio[1]} />
              <ul className="lp-creds">
                {c.founder.credentials.map((cr) => (
                  <li key={cr.title}>
                    <b>{cr.title}</b>
                    <span>{cr.org}</span>
                  </li>
                ))}
              </ul>
              <p className="lp-honest">{l.founder.abroad}</p>
              <div className="lp-row">
                <BookButton locale={locale} where="founder" label={c.founder.cta} variant="primary" />
                <a href={FOUNDER.linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost btn-block-sm">
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 10. Questions, then a way to ask one */}
        <section className="wrap lp-sec lp-faq" id="faq">
          <div>
            <Head k={l.faq.k} title={c.faq.h2} em={c.faq.h2em} />
            <a href={`mailto:${BRAND.email}`} className="lp-textlink">
              {BRAND.email}
            </a>
          </div>
          <div>
            {c.faq.items.map((f) => (
              <details key={f.q} className="faq-item">
                <summary>{f.q}</summary>
                <p className="faq-answer">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="wrap lp-sec lp-contact" id="contact">
          <Head k={l.contact.k} title={c.contact.h2} em={c.contact.h2em} sub={c.contact.lead} />
          <ContactForm locale={locale} />
        </section>
      </main>
      <SiteFooter locale={locale} />
      <StickyBookBar locale={locale} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(c.faq.items)) }}
      />
    </div>
  );
}
