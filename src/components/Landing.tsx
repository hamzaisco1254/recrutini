import Link from "next/link";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import { prisma } from "@/lib/db";
import ReviewCard, { Stars, type PublicReview } from "@/components/ReviewCard";
import { StickyBookBar } from "@/components/BookCta";
import ContactForm from "@/components/ContactForm";
import HeroStage from "@/components/landing/HeroStage";
import { Counters, FounderBlock, Head, ServiceDoors } from "@/components/landing/Blocks";
import { localePath, t, type Locale } from "@/lib/i18n";
import { landing } from "@/lib/landing";

/**
 * The home page, once, for both languages.
 *
 * A short hub rather than a long scroll. It answers one question, do I know
 * the job I want or not, and sends the visitor to the page of the service
 * that fits: /prepare for CV and interview preparation, /orientation for
 * orientation with a psychologist. Everything about each service lives on
 * its own page, reached from here or straight from the menu.
 */
export default async function Landing({ locale }: { locale: Locale }) {
  const c = t(locale);
  const l = landing(locale);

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
      <SiteHeader locale={locale} />
      <main>
        {/* 1. Two lines, two doors */}
        <HeroStage
          copy={l.hero}
          prepareHref={localePath(locale, "/prepare")}
          orientHref={localePath(locale, "/orientation")}
        />

        {/* 2. Four figures the site can stand behind */}
        <Counters locale={locale} label={c.proof.leadStrong} />

        {/* 3. The choice, each card leading to its service page */}
        <section className="wrap lp-sec" id="services">
          <Head k={l.paths.kicker} title={l.paths.title} />
          <ServiceDoors locale={locale} />
        </section>

        {/* 4. Who you work with */}
        <section className="wrap lp-sec" id="founder">
          <FounderBlock locale={locale} />
        </section>

        {/* 5. What candidates say, once there are candidates to say it */}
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

        {/* 6. A way to ask before choosing */}
        <section className="wrap lp-sec lp-contact" id="contact">
          <Head k={l.contact.k} title={c.contact.h2} em={c.contact.h2em} sub={c.contact.lead} />
          <ContactForm locale={locale} />
        </section>
      </main>
      <SiteFooter locale={locale} />
      <StickyBookBar locale={locale} price={l.sticky.title} note={l.sticky.note} />
    </div>
  );
}
