import type { Answers, RiasecArea, RiasecResult } from "../types";
import { AREAS, ONET_ITEMS } from "./items";

/**
 * Scoring of the O*NET Interest Profiler Short Form, web format.
 *
 * "Scores are computed by summing responses for each of the six Holland
 * types, with a score range of 0 to 40" where 0 = strongly dislike and
 * 4 = strongly like (O*NET Interest Profiler Manual, 2021, p. 31).
 *
 * No item is reverse-keyed. No norms are applied: the result is the
 * candidate's own six raw scores and their rank order.
 *
 * Missing data: all 60 answers are required. There is no imputation, so an
 * incomplete set throws rather than producing a score that looks complete.
 */
export function scoreOnet(answers: Answers): RiasecResult {
  const scores: Record<RiasecArea, number> = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };

  for (const item of ONET_ITEMS) {
    const v = answers[item.id];
    if (!Number.isInteger(v) || v < 0 || v > 4) {
      throw new Error(`Missing or invalid answer for ${item.id}`);
    }
    scores[item.area] += v;
  }

  // Stable sort: equal scores keep RIASEC order, and are reported as ties.
  const ranked = [...AREAS].sort((a, b) => scores[b] - scores[a]);

  // A tie matters when it decides who is in the top three or in what order.
  // The paper form leaves that choice to the candidate, so we report the tie
  // and do not break it for them.
  const ties: RiasecArea[][] = [];
  const seen = new Set<number>();
  for (const area of ranked.slice(0, 3)) {
    const s = scores[area];
    if (seen.has(s)) continue;
    seen.add(s);
    const group = AREAS.filter((a) => scores[a] === s);
    if (group.length > 1) ties.push(group);
  }

  const flat = AREAS.every((a) => scores[a] === scores.R);

  return { kind: "riasec", scores, ranked, ties, flat };
}

/** The three-letter interest code, highest area first. */
export function interestCode(result: RiasecResult) {
  return result.ranked.slice(0, 3).join("");
}
