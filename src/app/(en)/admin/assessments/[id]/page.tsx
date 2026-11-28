import Link from "next/link";
import { notFound } from "next/navigation";
import AdminShell from "@/components/AdminShell";
import ReportBody from "@/components/assessments/ReportBody";
import { StatusBadge } from "@/components/assessments/AssessShell";
import { prisma } from "@/lib/db";
import { isLocale, type Locale } from "@/lib/i18n";
import { ac } from "@/assessments/copy";
import { instrumentById, statusOf } from "@/assessments/registry";
import type { AssessmentResult } from "@/assessments/types";
import { requireAdmin } from "@/server/admin";

export const dynamic = "force-dynamic";
export const metadata = { robots: { index: false, follow: false } };

/**
 * A report a candidate chose to share with their coach.
 *
 * The page answers 404 for every assessment that is not currently shared, so
 * an id is worth nothing on its own and withdrawing the share closes this
 * page at once.
 */
export default async function AdminAssessment({ params }: { params: Promise<{ id: string }> }) {
  const admin = await requireAdmin();
  const { id } = await params;

  const session = await prisma.assessmentSession.findUnique({ where: { id } }).catch(() => null);
  if (!session || !session.sharedOrderRef || session.status !== "COMPLETED" || !session.result) notFound();
  const meta = instrumentById(session.instrument);
  if (!meta) notFound();

  const order = await prisma.order
    .findUnique({ where: { ref: session.sharedOrderRef }, select: { id: true, name: true, ref: true } })
    .catch(() => null);
  if (!order) notFound();

  const taken: Locale = isLocale(session.locale) ? session.locale : "en";
  const status = statusOf(meta, taken);

  return (
    <AdminShell email={admin.email} active="orders">
      <Link href={`/admin/orders/${order.id}`} style={{ fontSize: 14, color: "#86837A" }}>
        ← {order.name} · {order.ref}
      </Link>
      <h1 className="serif" style={{ fontSize: "clamp(26px,6vw,32px)", margin: "12px 0 10px", letterSpacing: "-0.02em" }}>
        {meta.title.en}
      </h1>
      <StatusBadge status={status} label={ac("en").status[status]} />
      <p style={{ color: "#56544C", margin: "12px 0 0", maxWidth: "72ch", lineHeight: 1.6 }}>
        {meta.officialName} · taken in {taken === "fr" ? "French" : "English"} on{" "}
        {(session.completedAt ?? session.updatedAt).toISOString().slice(0, 10)}. Shared by the candidate for
        coaching. Do not use it to accept, rank or refuse anyone.
      </p>
      <div style={{ maxWidth: 820 }}>
        <ReportBody meta={meta} result={session.result as unknown as AssessmentResult} locale="en" />
      </div>
    </AdminShell>
  );
}
