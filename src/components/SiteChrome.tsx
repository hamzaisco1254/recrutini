import Link from "next/link";
import { BRAND, whatsappLink } from "@/lib/brand";
import { localePath, t, type Locale } from "@/lib/i18n";
import LangPick from "./LangPick";
import { ActiveLink, MenuButton, StickyHeader } from "./SiteNav";
import { services } from "@/lib/services";
import { landing } from "@/lib/landing";

/**
 * The R of Libre Caslon Display — the same face the wordmark is set in —
 * carried as outlines so the mark never waits on a webfont, and never shifts
 * if one fails to load.
 */
const R_PATH =
  "M647 8V0H544Q520 0 508.0 7.0Q496 14 483 34L330 281Q316 304 306.5 309.5Q297 315 273 315H199V16L286 8V0H40V8L122 16V674L40 682V690H293Q411 690 473.0 642.5Q535 595 535 505Q535 435 497.0 390.0Q459 345 387 328H388L571 42Q584 22 596.5 15.0Q609 8 633 8ZM199 678V330H290Q370 330 408.5 372.5Q447 415 447 503Q447 592 408.0 635.0Q369 678 290 678Z";

/**
 * The mark: a serif R standing on the stroke a reader leaves when a line is
 * worth keeping. On a dark ground the letter reverses; the accent never does.
 */
export function LogoMark({ size = 34, dark = false }: { size?: number; dark?: boolean }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      style={{ flex: "none", display: "block" }}
    >
      <rect x="6.32" y="28.51" width="27.35" height="6.40" fill="#FFD22F" />
      <g fill={dark ? "#FFFFFF" : "#111111"}>
        <path transform="translate(6.559 33.5) scale(0.039130 -0.039130)" d={R_PATH} />
      </g>
    </svg>
  );
}

export function Logo({ dark = false, size = 34 }: { dark?: boolean; size?: number }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 11 }}>
      <LogoMark size={size} dark={dark} />
      <span
        className="serif logo-word"
        style={{
          fontSize: size * 0.66,
          letterSpacing: "-0.015em",
          lineHeight: 1,
          color: dark ? "#fff" : undefined,
        }}
      >
        {BRAND.name}
      </span>
    </span>
  );
}

export function SiteHeader({
  dark = false,
  locale = "en",
}: {
  dark?: boolean;
  locale?: Locale;
  /** Kept for callers written before every entry became a page. */
  reviewsOnPage?: boolean;
}) {
  const c = t(locale);
  const m = services(locale).menu;
  const base = localePath(locale, "/");
  const prepare = localePath(locale, "/prepare");
  const orient = localePath(locale, "/orientation");
  const book = localePath(locale, "/book");
  const wa = whatsappLink(
    locale === "fr" ? "Bonjour, j'ai une question sur Recrutini." : "Hello, I have a question about Recrutini.",
  );

  return (
    <StickyHeader dark={dark}>
      <div className="wrap site-head">
        <div className="head-brand">
          <Link href={base} style={{ display: "inline-flex", padding: "6px 0" }} aria-label={`${BRAND.name}, ${m.home}`}>
            <Logo dark={dark} />
          </Link>
        </div>

        {/* Desktop: the two services, numbered, then reviews. Every entry is a page. */}
        <nav className="head-nav nv" aria-label={c.nav.sectionsLabel}>
          <ActiveLink href={prepare} className="nv-link">
            <span className="nv-n">{m.prepare.k}</span>
            {m.prepare.title}
          </ActiveLink>
          <ActiveLink href={orient} className="nv-link">
            <span className="nv-n">{m.orient.k}</span>
            {m.orient.title}
          </ActiveLink>
          <ActiveLink href={localePath(locale, "/reviews")} className="nv-link">
            {m.reviews}
          </ActiveLink>
        </nav>

        <div className="head-actions">
          <ActiveLink href={localePath(locale, "/status")} className="nv-file">
            {m.track}
          </ActiveLink>
          <LangPick locale={locale} dark={dark} label={c.nav.switchLabel} />
          <Link href={book} className={`btn head-btn ${dark ? "btn-yellow" : "btn-primary"}`}>
            {c.nav.book}
          </Link>

          {/* Phones and tablets: the same pages, as a sheet. */}
          <MenuButton label={c.nav.menuLabel} openLabel={c.nav.menu} closeLabel={c.nav.closeMenu}>
            <p className="ms-label">{m.servicesLabel}</p>
            <ActiveLink href={prepare} className="ms-svc">
              <span className="ms-n">{m.prepare.k}</span>
              <span className="ms-main">
                <b>{m.prepare.title}</b>
                <span>{m.prepare.who}</span>
              </span>
              <span className="ms-price">{m.prepare.price}</span>
              <Chevron />
            </ActiveLink>
            <ActiveLink href={orient} className="ms-svc ms-svc-ink">
              <span className="ms-n">{m.orient.k}</span>
              <span className="ms-main">
                <b>{m.orient.title}</b>
                <span>{m.orient.who}</span>
              </span>
              <span className="ms-price">{m.orient.price}</span>
              <Chevron />
            </ActiveLink>

            <p className="ms-label">{m.moreLabel}</p>
            <nav className="ms-links" aria-label={m.moreLabel}>
              <ActiveLink href={base}>{m.home}</ActiveLink>
              <ActiveLink href={localePath(locale, "/reviews")}>{m.reviews}</ActiveLink>
              <ActiveLink href={localePath(locale, "/status")}>{m.track}</ActiveLink>
              <ActiveLink href={localePath(locale, "/assessments")}>
                {m.assessments}
                <small>{m.assessmentsNote}</small>
              </ActiveLink>
            </nav>

            <div className="ms-foot">
              <Link href={book} className="btn btn-yellow btn-lg ms-book">
                {c.common.book}
              </Link>
              <p className="ms-ask">
                {m.ask}{" "}
                {wa ? (
                  <a href={wa} target="_blank" rel="noreferrer">
                    WhatsApp
                  </a>
                ) : null}
                {wa ? " · " : ""}
                <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
              </p>
            </div>
          </MenuButton>
        </div>
      </div>
    </StickyHeader>
  );
}

function Chevron() {
  return (
    <svg className="ms-chev" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      <path d="M6 3.5l4.5 4.5L6 12.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SiteFooter({ locale = "en" }: { locale?: Locale }) {
  const c = t(locale);
  const m = services(locale).menu;
  const l = landing(locale);
  const wa = whatsappLink(
    locale === "fr"
      ? "Bonjour, j'ai une question sur Recrutini."
      : "Hello, I have a question about Recrutini.",
  );
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="cta-panel">
          <div>
            <h2 className="serif cta-panel-h2">{c.footer.h2}</h2>
            <p className="cta-panel-p">{c.footer.sub}</p>
          </div>
          <div className="cta-panel-actions">
            <Link href={localePath(locale, "/prepare")} className="btn btn-yellow btn-block-sm">
              {l.paths.prepare.cta}
            </Link>
            <Link href={localePath(locale, "/orientation")} className="btn btn-on-ink btn-block-sm">
              {l.paths.orient.more}
            </Link>
          </div>
        </div>
        <div className="foot-row">
          <span className="foot-brand">
            <Logo size={26} /> <span className="foot-tag">{c.footer.tagline}</span>
          </span>
          <nav className="foot-links" aria-label="Footer">
            <Link href={localePath(locale, "/prepare")}>{m.prepare.title}</Link>
            <Link href={localePath(locale, "/orientation")}>{m.orient.title}</Link>
            <Link href={localePath(locale, "/reviews")}>{c.footer.reviews}</Link>
            <Link href={localePath(locale, "/status")}>{m.track}</Link>
            <Link href={localePath(locale, "/assessments")}>{m.assessments}</Link>
            <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
            {wa && (
              <a href={wa} target="_blank" rel="noreferrer">
                WhatsApp
              </a>
            )}
            <Link href={localePath(locale, "/legal/privacy")}>{c.footer.privacy}</Link>
            <Link href={localePath(locale, "/legal/terms")}>{c.footer.terms}</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
