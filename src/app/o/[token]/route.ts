import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { grantTrackAccess } from "@/lib/track";
import { isLocale, localePath, type Locale } from "@/lib/i18n";
import { isTokenShape, spaceOpen } from "@/lib/orientation-space";

export const dynamic = "force-dynamic";

/**
 * The private link sent to a paid orientation client: /o/<token>.
 *
 * It checks the token, hands the browser the pass for that order (the same
 * pass that opens the order file and the tests the psychologist opened), and
 * lands on the client's orientation space. A link of a cancelled or unpaid
 * order opens nothing.
 */
export async function GET(req: Request, { params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const to = (locale: Locale, query = "") =>
    NextResponse.redirect(new URL(`${localePath(locale, "/orientation/space")}${query}`, req.url), 303);

  if (!isTokenShape(token)) return to("en", "?e=invalid");

  let order: { ref: string; pack: string; payment: string; status: string; locale: string } | null = null;
  try {
    order = await prisma.order.findUnique({
      where: { spaceToken: token },
      select: { ref: true, pack: true, payment: true, status: true, locale: true },
    });
  } catch {
    order = null;
  }
  if (!order) return to("en", "?e=invalid");

  const locale: Locale = isLocale(order.locale) ? order.locale : "en";
  if (!spaceOpen(order)) return to(locale, "?e=closed");

  await grantTrackAccess(order.ref);
  return to(locale);
}
