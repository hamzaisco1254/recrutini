import "server-only";
import { prisma } from "@/lib/db";
import { getAdmin } from "@/lib/auth";
import { trackedRefs } from "@/lib/track";

/**
 * Who may take the assessments.
 *
 * The Assessment Center is part of the orientation service: a work
 * psychologist reads the results with the candidate. So it opens only in a
 * browser that holds the pass for a paid, live Orientation order (the same
 * pass that opens the order file, obtained with the order reference and its
 * email). The admin may also start one, to try the experience.
 *
 * The sittings themselves stay anonymous: no order is written on them. The
 * order is only checked, at the moment a sitting starts, and used again if
 * the candidate chooses to share a report with their psychologist.
 */
export type OrientationAccess = { ref: string | null; admin: boolean };

export async function orientationAccess(): Promise<OrientationAccess | null> {
  const refs = await trackedRefs();
  if (refs.length) {
    try {
      const order = await prisma.order.findFirst({
        where: {
          ref: { in: refs },
          pack: "ORIENTATION",
          payment: "PAID",
          status: { not: "CANCELLED" },
        },
        orderBy: { createdAt: "desc" },
        select: { ref: true },
      });
      if (order) return { ref: order.ref, admin: false };
    } catch {
      // A database hiccup closes the door rather than opening it.
    }
  }
  if (await getAdmin()) return { ref: null, admin: true };
  return null;
}

/** Whether an order entitles its holder to the Assessment Center. */
export function orderOpensAssessments(order: { pack: string; payment: string; status: string }) {
  return order.pack === "ORIENTATION" && order.payment === "PAID" && order.status !== "CANCELLED";
}
