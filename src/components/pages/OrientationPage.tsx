import type { Metadata } from "next";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import { BookButton, StickyBookBar } from "@/components/BookCta";
import { Arrow } from "@/components/landing/HeroStage";
import { FaqList, FounderBlock, Head, ServiceHero, SwitchCard } from "@/components/landing/Blocks";
import { CountUp, Reveal } from "@/components/landing/Motion";
import { INSTRUMENTS } from "@/assessments/registry";
import { TestSources } from "@/components/assessments/TestSources";
import { faqJsonLd } from "@/lib/seo";
import { localePath, t, type Locale } from "@/lib/i18n";
import { services } from "@/lib/services";

export function orientationMetadata(locale: Locale): Metadata {
  const s = services(locale).orient;
  return {
    title: s.metaTitle,
    description: s.metaDesc,
    alternates: {
      canonical: localePath(locale, "/orientation"),
      languages: { en: "/orientation", fr: "/fr/orientation", "x-default": "/orientation" },
    },
  };
}

/**
 * Professional orientation, on a page of its own: what the service is, the
 * three steps, the assessments it includes, who runs it, and the questions
 * people ask before booking. The assessments themselves open only for a
 * paid orientation booking; this page describes them.
 */
export default function OrientationPage({ locale }: { locale: Locale }) {
  const c = t(locale);
  const s = services(locale).orient;
  const pack = c.packs.orientation;

  return (
    <div className="lp">
      <SiteHeader locale={locale} />
      <main>
        <ServiceHero
          tone="orient"
          kicker={s.k}
          title={s.title}
          em={s.em}
          sub={s.sub}
          who={s.who}
          actions={
            <>
              <BookButton locale={locale} where="orient_hero" pack="ORIENTATION" label={s.cta} variant="primary" className="btn-lg lp-cta" />
              <a href="#how" className="btn btn-ghost btn-lg lp-cta">
                {s.stepsK}
                <Arrow />
              </a>
            </>
          }
          aside={
            <div className="lp-ticket sv-ticket">
              <span className="lp-k">{pack.title}</span>
              <div className="lp-price lp-price-xl">
                <b>
                  <CountUp to={pack.price} duration={1100} />
                </b>
                <span>dt</span>
              </div>
              <p className="lp-ticket-inc">{s.includes}</p>
              <ul className="lp-ticks">
                {pack.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <BookButton locale={locale} where="orient_ticket" pack="ORIENTATION" label={s.cta} className="lp-pack-go" />
            </div>
          }
        />

        <section className="wrap lp-sec" id="how">
          <Head k={s.stepsK} title={s.stepsTitle} />
          <ol className="sv-steps sv-steps-4">
            {s.steps.map((step, i) => (
              <Reveal as="li" key={step.n} delay={i * 80}>
                <span className="sv-step-n">{step.n}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </Reveal>
            ))}
          </ol>
        </section>

        <section className="lp-orient-band" id="assessments">
          <div className="wrap">
            <Head k={s.toolsK} title={s.toolsTitle} sub={s.toolsSub} />
            <div className="sv-tools">
              {INSTRUMENTS.map((inst, i) => (
                <Reveal as="article" key={inst.id} className="sv-tool" delay={i * 70}>
                  <span className="sv-tool-lock">{s.toolsLocked}</span>
                  <h3>{inst.title[locale]}</h3>
                  <p className="sv-tool-official">{inst.officialName}</p>
                  <TestSources meta={inst} label={s.toolsSources} />
                </Reveal>
              ))}
            </div>
            <p className="lp-honest">{s.honest}</p>
          </div>
        </section>

        <section className="wrap lp-sec" id="founder">
          <FounderBlock
            locale={locale}
            body={s.whoBody}
            cta={<BookButton locale={locale} where="orient_founder" pack="ORIENTATION" label={s.cta} variant="primary" />}
          />
        </section>

        <section className="wrap lp-sec lp-faq" id="faq">
          <Head k={s.faqK} title={s.faqTitle} />
          <FaqList items={s.faq} />
        </section>

        <section className="wrap lp-sec sv-end">
          <SwitchCard
            k={s.switchK}
            title={s.switchTitle}
            body={s.switchBody}
            cta={s.switchCta}
            href={localePath(locale, "/prepare")}
          />
        </section>
      </main>
      <SiteFooter locale={locale} />
      <StickyBookBar locale={locale} pack="ORIENTATION" price={`${pack.price} dt`} note={s.includes} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(s.faq)) }}
      />
    </div>
  );
}
