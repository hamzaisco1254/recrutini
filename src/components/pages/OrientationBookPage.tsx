import type { Metadata } from "next";
import { SiteHeader, SiteFooter, LogoMark } from "@/components/SiteChrome";
import OrientationForm from "@/components/OrientationForm";
import { BRAND } from "@/lib/brand";
import { buildCalendar } from "@/lib/schedule";
import { localePath, t, type Locale } from "@/lib/i18n";
import { services } from "@/lib/services";
import { INSTRUMENTS } from "@/assessments/registry";

export function orientationBookMetadata(locale: Locale): Metadata {
  return {
    title: services(locale).form.metaTitle,
    alternates: {
      canonical: localePath(locale, "/orientation/book"),
      languages: { en: "/orientation/book", fr: "/fr/orientation/book", "x-default": "/orientation/book" },
    },
    // A booking page is for the person on it, not for search engines.
    robots: { index: false, follow: true },
  };
}

export default async function OrientationBookPage({ locale }: { locale: Locale }) {
  const c = t(locale);
  const f = services(locale).form;

  let days: Awaited<ReturnType<typeof buildCalendar>> = [];
  let dbError = false;
  try {
    days = await buildCalendar(locale);
  } catch {
    dbError = true;
  }

  // Names and scientific sources only: the tests themselves stay closed
  // until the psychologist opens them, after payment.
  const tests = INSTRUMENTS.map((i) => ({
    id: i.id,
    title: i.title[locale],
    official: i.officialName,
    sources: i.references.filter((r) => !/licen[cs]e/i.test(r.text)).map((r) => ({ text: r.text, url: r.url })),
  }));

  return (
    <div style={{ minHeight: "100vh", background: "#F7F6F2" }}>
      <SiteHeader locale={locale} />
      <main className="wrap" style={{ paddingTop: 44, paddingBottom: 80, maxWidth: 820 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <LogoMark size={30} />
          <div className="eyebrow">{f.eyebrow}</div>
        </div>
        <h1 className="serif" style={{ fontSize: "clamp(27px,5.5vw,44px)", letterSpacing: "-0.02em", margin: "12px 0 8px" }}>
          {f.h1}
        </h1>
        <p style={{ fontSize: 17, color: "#56544C", maxWidth: "56ch", margin: "0 0 28px" }}>{f.lead}</p>

        {dbError && (
          <div className="card" style={{ padding: 20, marginBottom: 20, borderColor: "#E3CCCC", background: "#F6EEEE" }}>
            {c.book.dbError}{" "}
            <a href={`mailto:${BRAND.email}`} style={{ borderBottom: "2px solid #FFD22F" }}>
              {BRAND.email}
            </a>
          </div>
        )}

        <OrientationForm locale={locale} days={days} tzLabel={BRAND.tzLabel} tests={tests} />
      </main>
      <SiteFooter locale={locale} />
    </div>
  );
}
