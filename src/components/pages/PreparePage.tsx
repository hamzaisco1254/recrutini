import type { Metadata } from "next";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import { AskFirst, BookButton, StickyBookBar } from "@/components/BookCta";
import { Arrow } from "@/components/landing/HeroStage";
import { FaqList, Head, Matrix, PackGrid, ServiceHero, SwitchCard } from "@/components/landing/Blocks";
import { Reveal } from "@/components/landing/Motion";
import { faqJsonLd } from "@/lib/seo";
import { localePath, t, type Locale } from "@/lib/i18n";
import { services } from "@/lib/services";

export function prepareMetadata(locale: Locale): Metadata {
  const s = services(locale).prepare;
  return {
    title: s.metaTitle,
    description: s.metaDesc,
    alternates: {
      canonical: localePath(locale, "/prepare"),
      languages: { en: "/prepare", fr: "/fr/prepare", "x-default": "/prepare" },
    },
  };
}

/**
 * CV and interview preparation, on a page of its own: the packs first, then
 * how booking works, why a person rather than a tool, and the questions
 * people ask before booking.
 */
export default function PreparePage({ locale }: { locale: Locale }) {
  const c = t(locale);
  const s = services(locale).prepare;

  return (
    <div className="lp">
      <SiteHeader locale={locale} />
      <main>
        <ServiceHero
          tone="prepare"
          kicker={s.k}
          title={s.title}
          em={s.em}
          sub={s.sub}
          who={s.who}
          actions={
            <>
              <a href="#packs" className="btn btn-primary btn-lg lp-cta">
                {s.cta}
                <Arrow />
              </a>
              <BookButton locale={locale} where="prepare_hero" label={s.secondary} variant="ghost" className="btn-lg lp-cta" />
            </>
          }
          aside={
            <ul className="sv-facts">
              {s.facts.map(([price, label]) => (
                <li key={label}>
                  <b>{price}</b>
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          }
        />

        <section className="wrap lp-sec" id="packs">
          <Head k={s.packsK} title={s.packsTitle} sub={c.packs.footnote} />
          <PackGrid locale={locale} />
        </section>

        <section className="wrap lp-sec" id="process">
          <Head k={s.processK} title={s.processTitle} />
          <div className="lp-process">
            {c.process.steps.map((step, i) => (
              <Reveal key={step.n} className="lp-process-item" delay={i * 70}>
                <span className="lp-step-n">{step.n}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </Reveal>
            ))}
          </div>
          <div className="lp-row">
            <BookButton locale={locale} where="prepare_process" label={c.hero.cta} variant="primary" />
            <AskFirst where="prepare_process" locale={locale} />
          </div>
        </section>

        <section className="band-ink lp-human" id="why">
          <div className="wrap lp-sec">
            <Head k={s.humanK} title={c.human.h2} em={c.human.h2em} dark />
            <Matrix locale={locale} />
            <div className="human-verdict">
              <p className="serif">{c.human.verdict}</p>
              <BookButton locale={locale} where="prepare_human" pack="INTERVIEW" label={c.human.cta} variant="yellow" />
            </div>
          </div>
        </section>

        <section className="wrap lp-sec lp-faq" id="faq">
          <Head k={s.faqK} title={c.faq.h2} em={c.faq.h2em} />
          <FaqList items={c.faq.items} />
        </section>

        <section className="wrap lp-sec sv-end">
          <SwitchCard
            dark
            k={s.switchK}
            title={s.switchTitle}
            body={s.switchBody}
            cta={s.switchCta}
            href={localePath(locale, "/orientation")}
          />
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
