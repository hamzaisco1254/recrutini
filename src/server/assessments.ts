"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { isLocale, localePath, type Locale } from "@/lib/i18n";
import { normalizeRef } from "@/lib/ref";
import { clearAttempts, clientKey, noteAttempt, tooManyAttempts } from "@/lib/track";
import { canOpenAssessment, forgetAssessment, grantAssessment } from "@/lib/assess-access";
import { canStart, orientationAccess } from "@/lib/orientation-access";
import { makeCode, normalizeCode } from "@/assessments/code";
import { cleanAnswers, itemIds, score } from "@/assessments/engine";
import { adminLocale, instrumentById, instrumentBySlug } from "@/assessments/registry";
import type { InstrumentId } from "@/assessments/types";

/**
 * Everything a candidate can do to an assessment.
 *
 * Three rules hold for every action here:
 *  - the browser must hold the pass for the code it names, or nothing happens;
 *  - answers are validated against the instrument on the server, and scores
 *    are computed here from stored answers. The browser never sends a score;
 *  - no personal detail is written. The only link to a person is the order
 *    reference the candidate adds themselves when they share with their coach.
 */

/** Bump when the consent text on the information page changes in substance. */
const CONSENT_VERSION = "2026-11";

const DAY = 24 * 60 * 60 * 1000;
/** An unfinished sitting is kept this long after its last answer. */
const KEEP_UNFINISHED_MS = 30 * DAY;
/** A finished result is kept this long after completion. */
const KEEP_RESULT_MS = 365 * DAY;

function localeOf(x: unknown): Locale {
  return isLocale(x) ? x : "en";
}

/** Start a sitting. A plain form post, so it works before any script loads. */
export async function startAssessment(formData: FormData) {
  const locale = localeOf(formData.get("locale"));
  const slug = String(formData.get("slug") ?? "");
  const meta = instrumentBySlug(slug);
  if (!meta) redirect(localePath(locale, "/assessments"));

  // A test opens only for a paid orientation client for whom the
  // psychologist has opened it (or for the admin). Checked here, on the
  // server, whatever the page showed.
  if (!canStart(await orientationAccess(), meta.id)) {
    redirect(localePath(locale, `/assessments/${meta.slug}?e=locked#start`));
  }

  // Consent is required, and checked here as well as in the browser.
  if (formData.get("consent") !== "on") {
    redirect(localePath(locale, `/assessments/${meta.slug}?e=consent#start`));
  }

  let code = "";
  try {
    // A collision on 40 random bits is not expected; retry once all the same.
    for (let attempt = 0; attempt < 2 && !code; attempt++) {
      const candidate = makeCode();
      const exists = await prisma.assessmentSession.findUnique({
        where: { code: candidate },
        select: { id: true },
      });
      if (exists) continue;
      await prisma.assessmentSession.create({
        data: {
          code: candidate,
          instrument: meta.id,
          version: meta.version,
          // The language of the items, which is not always the language of
          // the page: an instrument with no version in the candidate's
          // language is sat in its original one.
          locale: adminLocale(meta, locale),
          consentVersion: CONSENT_VERSION,
          consentAt: new Date(),
          expiresAt: new Date(Date.now() + KEEP_UNFINISHED_MS),
        },
      });
      code = candidate;
    }
  } catch {
    code = "";
  }
  if (!code) redirect(localePath(locale, `/assessments/${meta.slug}?e=server#start`));

  await grantAssessment(code);
  redirect(localePath(locale, `/assessments/session/${code}`));
}

const saveSchema = z.object({
  code: z.string().max(20),
  answers: z.record(z.string().max(12), z.number().int().min(0).max(9)),
});

export type SaveResult = { ok: true } | { ok: false; error: "access" | "closed" | "server" };

/**
 * Autosave. The browser sends its whole answer sheet each time, in order, so
 * the stored sheet is always exactly what the candidate last saw: there is no
 * merge to get wrong when two saves cross.
 */
export async function saveAnswers(raw: unknown): Promise<SaveResult> {
  const parsed = saveSchema.safeParse(raw);
  if (!parsed.success) return { ok: false, error: "server" };
  const code = normalizeCode(parsed.data.code);
  if (!code || !(await canOpenAssessment(code))) return { ok: false, error: "access" };

  try {
    const session = await prisma.assessmentSession.findUnique({
      where: { code },
      select: { instrument: true, status: true },
    });
    if (!session) return { ok: false, error: "access" };
    if (session.status !== "IN_PROGRESS") return { ok: false, error: "closed" };

    const answers = cleanAnswers(session.instrument as InstrumentId, parsed.data.answers);
    await prisma.assessmentSession.update({
      where: { code },
      data: { answers, expiresAt: new Date(Date.now() + KEEP_UNFINISHED_MS) },
    });
    return { ok: true };
  } catch {
    return { ok: false, error: "server" };
  }
}

export type CompleteResult =
  | { ok: true }
  | { ok: false; error: "access" | "incomplete" | "server"; missing?: string[] };

/** Score the sitting and close it. Idempotent: a closed sitting stays closed. */
export async function completeAssessment(raw: unknown): Promise<CompleteResult> {
  const parsed = saveSchema.safeParse(raw);
  if (!parsed.success) return { ok: false, error: "server" };
  const code = normalizeCode(parsed.data.code);
  if (!code || !(await canOpenAssessment(code))) return { ok: false, error: "access" };

  try {
    const session = await prisma.assessmentSession.findUnique({
      where: { code },
      select: { instrument: true, status: true },
    });
    if (!session) return { ok: false, error: "access" };
    if (session.status === "COMPLETED") return { ok: true };

    const meta = instrumentById(session.instrument);
    if (!meta) return { ok: false, error: "server" };

    const answers = cleanAnswers(meta.id, parsed.data.answers);
    if (meta.requireAll) {
      const missing = itemIds(meta.id).filter((id) => answers[id] === undefined);
      if (missing.length) return { ok: false, error: "incomplete", missing };
    }

    const result = score(meta.id, answers);
    const now = new Date();
    await prisma.assessmentSession.update({
      where: { code },
      data: {
        answers,
        result,
        status: "COMPLETED",
        completedAt: now,
        expiresAt: new Date(now.getTime() + KEEP_RESULT_MS),
      },
    });
    return { ok: true };
  } catch {
    return { ok: false, error: "server" };
  }
}

/** Reopen an assessment on a new device by typing its code. */
export async function openByCode(formData: FormData) {
  const locale = localeOf(formData.get("locale"));
  const back = (e: string) => localePath(locale, `/assessments?e=${e}#mine`);
  const key = await clientKey();
  if (tooManyAttempts(key)) redirect(back("slow"));
  noteAttempt(key);

  const code = normalizeCode(String(formData.get("code") ?? ""));
  if (!code) redirect(back("code"));

  let found: { status: string } | null = null;
  try {
    found = await prisma.assessmentSession.findUnique({ where: { code }, select: { status: true } });
  } catch {
    found = null;
  }
  if (!found) redirect(back("code"));

  clearAttempts(key);
  await grantAssessment(code);
  redirect(
    localePath(
      locale,
      found.status === "COMPLETED" ? `/assessments/report/${code}` : `/assessments/session/${code}`,
    ),
  );
}

/**
 * Share one result with the coach handling the candidate's own order.
 *
 * It takes the order reference and the email the order was placed with, the
 * same pair that opens the order file, so a result can only ever be attached
 * to an order by the person who owns both.
 */
export async function shareWithCoach(formData: FormData) {
  const locale = localeOf(formData.get("locale"));
  const code = normalizeCode(String(formData.get("code") ?? ""));
  if (!code || !(await canOpenAssessment(code))) redirect(localePath(locale, "/assessments"));
  const back = (q: string) => localePath(locale, `/assessments/report/${code}?${q}#share`);

  const key = await clientKey();
  if (tooManyAttempts(key)) redirect(back("share=slow"));
  noteAttempt(key);

  const ref = normalizeRef(String(formData.get("ref") ?? ""));
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  if (formData.get("agree") !== "on" || !ref || !email) redirect(back("share=bad"));

  let ok = false;
  try {
    const order = await prisma.order.findFirst({ where: { ref }, select: { ref: true, email: true } });
    if (order && order.email.trim().toLowerCase() === email) {
      await prisma.assessmentSession.update({
        where: { code },
        data: { sharedOrderRef: order.ref },
      });
      ok = true;
    }
  } catch {
    ok = false;
  }
  if (!ok) redirect(back("share=bad"));
  clearAttempts(key);
  redirect(back("share=on"));
}

/**
 * One-click share for an orientation client: the order is the one this
 * browser already holds the pass for, so nothing has to be typed again.
 */
export async function shareWithMyOrientation(formData: FormData) {
  const locale = localeOf(formData.get("locale"));
  const code = normalizeCode(String(formData.get("code") ?? ""));
  if (!code || !(await canOpenAssessment(code))) redirect(localePath(locale, "/assessments"));
  const back = (q: string) => localePath(locale, `/assessments/report/${code}?${q}#share`);
  const access = await orientationAccess();
  if (!access?.ref || !access.paid) redirect(back("share=bad"));
  try {
    await prisma.assessmentSession.update({ where: { code }, data: { sharedOrderRef: access.ref } });
  } catch {
    redirect(back("share=bad"));
  }
  redirect(back("share=on"));
}

export async function stopSharing(formData: FormData) {
  const locale = localeOf(formData.get("locale"));
  const code = normalizeCode(String(formData.get("code") ?? ""));
  if (!code || !(await canOpenAssessment(code))) redirect(localePath(locale, "/assessments"));
  try {
    await prisma.assessmentSession.update({ where: { code }, data: { sharedOrderRef: null } });
  } catch {
    redirect(localePath(locale, `/assessments/report/${code}?share=bad#share`));
  }
  redirect(localePath(locale, `/assessments/report/${code}?share=off#share`));
}

/** Erase a sitting and everything in it, at once. There is no soft delete. */
export async function deleteAssessment(formData: FormData) {
  const locale = localeOf(formData.get("locale"));
  const code = normalizeCode(String(formData.get("code") ?? ""));
  if (!code || !(await canOpenAssessment(code))) redirect(localePath(locale, "/assessments"));
  try {
    await prisma.assessmentSession.deleteMany({ where: { code } });
  } catch {
    redirect(localePath(locale, `/assessments/report/${code}?del=bad#delete`));
  }
  await forgetAssessment(code);
  redirect(localePath(locale, "/assessments?deleted=1#mine"));
}
