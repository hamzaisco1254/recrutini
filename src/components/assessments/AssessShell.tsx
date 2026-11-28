import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import type { Locale } from "@/lib/i18n";

/** The site's own header and footer around every Assessment Center page. */
export default function AssessShell({
  locale,
  narrow = false,
  quiet = false,
  children,
}: {
  locale: Locale;
  narrow?: boolean;
  /** During a sitting: no footer call to action competing with the item. */
  quiet?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div style={{ minHeight: "100vh", background: "#F7F6F2", display: "flex", flexDirection: "column" }}>
      <SiteHeader locale={locale} />
      <main className={`wrap ac-main${narrow ? " ac-narrow" : ""}`}>{children}</main>
      {!quiet && (
        <div className="ac-no-print">
          <SiteFooter locale={locale} />
        </div>
      )}
    </div>
  );
}

export function StatusBadge({ status, label }: { status: string; label: string }) {
  return (
    <span className="ac-status" data-status={status}>
      {label}
    </span>
  );
}
