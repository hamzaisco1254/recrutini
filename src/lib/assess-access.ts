import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

/**
 * Which assessments this browser may open.
 *
 * An assessment has no owner record: the candidate proves it is theirs by
 * holding its private code. Starting an assessment, or typing its code,
 * writes that code into a signed, http-only pass, so the candidate can come
 * back on the same device without typing anything. The pass holds codes only.
 * It is the same idea as the pass for an order file (lib/track.ts), kept in
 * its own cookie so the two never widen each other.
 */

const COOKIE = "recrutini_assess";
const MAX_AGE = 60 * 60 * 24 * 365; // results are kept 12 months
const MAX_CODES = 30;

function secret() {
  const s = process.env.AUTH_SECRET;
  if (!s) throw new Error("AUTH_SECRET is not set");
  return new TextEncoder().encode(s);
}

export async function myAssessmentCodes(): Promise<string[]> {
  try {
    const jar = await cookies();
    const token = jar.get(COOKIE)?.value;
    if (!token) return [];
    const { payload } = await jwtVerify(token, secret());
    const codes = payload.codes;
    return Array.isArray(codes) ? codes.filter((c): c is string => typeof c === "string") : [];
  } catch {
    return [];
  }
}

async function write(codes: string[]) {
  const token = await new SignJWT({ codes })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${MAX_AGE}s`)
    .sign(secret());
  const jar = await cookies();
  jar.set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function grantAssessment(code: string) {
  const codes = Array.from(new Set([...(await myAssessmentCodes()), code])).slice(-MAX_CODES);
  await write(codes);
}

export async function forgetAssessment(code: string) {
  await write((await myAssessmentCodes()).filter((c) => c !== code));
}

export async function canOpenAssessment(code: string) {
  return (await myAssessmentCodes()).includes(code);
}
