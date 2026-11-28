/**
 * The private code a candidate holds for one assessment, e.g. AS-7KQ2-M9XD.
 *
 * It is the only identifier attached to a result: no name, no email. Eight
 * characters from a 32-letter alphabet give 40 bits, and lookups are
 * throttled, so the code cannot be guessed in practice. The alphabet is the
 * one order references use: no I, O, 0 or 1, so it survives being read aloud.
 */
const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function makeCode() {
  const bytes = new Uint32Array(8);
  crypto.getRandomValues(bytes);
  let body = "";
  for (const b of bytes) body += ALPHABET[b % ALPHABET.length];
  return `AS-${body.slice(0, 4)}-${body.slice(4)}`;
}

/** Accepts the code however it was typed; returns null when it cannot be one. */
export function normalizeCode(input: string): string | null {
  const cleaned = input.toUpperCase().replace(/[^A-Z0-9]/g, "");
  const body = cleaned.startsWith("AS") && cleaned.length === 10 ? cleaned.slice(2) : cleaned;
  if (body.length !== 8) return null;
  for (const ch of body) if (!ALPHABET.includes(ch)) return null;
  return `AS-${body.slice(0, 4)}-${body.slice(4)}`;
}
