import "server-only";
import { randomBytes } from "node:crypto";
import { prisma } from "@/lib/db";
import { SITE_URL } from "@/lib/brand";
import { INSTRUMENTS } from "@/assessments/registry";

/**
 * The private orientation space of one paid client.
 *
 * Each paid Orientation order gets a secret link, /o/<token>. Opening it
 * hands the browser the same pass as the order file (so the tests the
 * psychologist opened become available) and lands on the client's space:
 * their session, their tests and, once published, their final report.
 * The link works only while the order is paid and not cancelled.
 */

/** 144 random bits, URL-safe: not guessable, short enough to paste. */
export function makeSpaceToken() {
  return randomBytes(18).toString("base64url");
}

export function isTokenShape(token: string) {
  return /^[A-Za-z0-9_-]{24}$/.test(token);
}

export function spaceUrl(token: string) {
  return `${SITE_URL}/o/${token}`;
}

export function spaceOpen(order: { pack: string; payment: string; status: string }) {
  return order.pack === "ORIENTATION" && order.payment === "PAID" && order.status !== "CANCELLED";
}

/**
 * Give a paid orientation order its link, and open every test for it when
 * none has been chosen yet. Returns the token, or null when the order is not
 * a paid orientation order.
 */
export async function ensureSpace(orderId: string) {
  const order = await prisma.order.findUnique({
    where: { id: orderId },
    select: { pack: true, payment: true, status: true, spaceToken: true, approvedTests: true },
  });
  if (!order || !spaceOpen(order)) return null;
  const data: { spaceToken?: string; approvedTests?: string[] } = {};
  if (!order.spaceToken) data.spaceToken = makeSpaceToken();
  if (order.approvedTests.length === 0) data.approvedTests = INSTRUMENTS.map((i) => i.id);
  if (Object.keys(data).length) await prisma.order.update({ where: { id: orderId }, data });
  return data.spaceToken ?? order.spaceToken;
}

/* ---------------------------------------------------------------- report */

export const REPORT_FIELDS = [
  "summary",
  "realSkills",
  "requiredSkills",
  "gap",
  "directions",
  "trainings",
  "followUp",
] as const;

export type ReportField = (typeof REPORT_FIELDS)[number];

export type OrientationReport = Partial<Record<ReportField, string>> & {
  published?: boolean;
  publishedAt?: string;
  updatedAt?: string;
};

export function readReport(raw: unknown): OrientationReport {
  if (!raw || typeof raw !== "object") return {};
  const r = raw as Record<string, unknown>;
  const out: OrientationReport = {};
  for (const f of REPORT_FIELDS) if (typeof r[f] === "string") out[f] = r[f] as string;
  if (r.published === true) out.published = true;
  if (typeof r.publishedAt === "string") out.publishedAt = r.publishedAt;
  if (typeof r.updatedAt === "string") out.updatedAt = r.updatedAt;
  return out;
}
