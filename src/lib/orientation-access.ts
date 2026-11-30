import "server-only";
import { prisma } from "@/lib/db";
import { getAdmin } from "@/lib/auth";
import { trackedRefs } from "@/lib/track";

/**
 * Who may take which test.
 *
 * The psychotechnical tests are part of professional orientation and are
 * taken with the psychologist. A test opens for a client only when both are
 * true for an Orientation order this browser holds the pass for (the same
 * pass that opens the order file, obtained with the order reference and its
 * email):
 *
 *  - the order is paid and not cancelled, and
 *  - the psychologist has opened that test for this order in the admin.
 *
 * Before that the client sees only each test's name and scientific sources.
 * The admin may start any test, to try the experience.
 *
 * The sittings themselves stay anonymous: no order is written on them. The
 * order is checked when a sitting starts, and used again only if the client
 * chooses to share a report with their psychologist.
 */
export type OrientationAccess = {
  /** The orientation order this browser holds, if any. */
  ref: string | null;
  paid: boolean;
  /** Tests the psychologist has opened for that order. */
  approved: string[];
  admin: boolean;
};

export async function orientationAccess(): Promise<OrientationAccess | null> {
  const admin = Boolean(await getAdmin());
  const refs = await trackedRefs();
  if (refs.length) {
    try {
      const orders = await prisma.order.findMany({
        where: { ref: { in: refs }, pack: "ORIENTATION", status: { not: "CANCELLED" } },
        orderBy: { createdAt: "desc" },
        select: { ref: true, payment: true, approvedTests: true },
      });
      if (orders.length) {
        const paidOrders = orders.filter((o) => o.payment === "PAID");
        const main = paidOrders[0] ?? orders[0];
        const approved = Array.from(new Set(paidOrders.flatMap((o) => o.approvedTests)));
        return { ref: main.ref, paid: paidOrders.length > 0, approved, admin };
      }
    } catch {
      // A database hiccup closes the door rather than opening it.
    }
  }
  return admin ? { ref: null, paid: false, approved: [], admin: true } : null;
}

/** Whether this visitor may start the test with this registry id. */
export function canStart(access: OrientationAccess | null, instrumentId: string) {
  if (!access) return false;
  if (access.admin) return true;
  return access.paid && access.approved.includes(instrumentId);
}

/** The state of one test for one order, as the client's file page shows it. */
export function testState(
  order: { payment: string; status: string; approvedTests: string[] },
  instrumentId: string,
): "open" | "pay" | "wait" {
  if (!order.approvedTests.includes(instrumentId)) return "wait";
  if (order.payment !== "PAID" || order.status === "CANCELLED") return "pay";
  return "open";
}
