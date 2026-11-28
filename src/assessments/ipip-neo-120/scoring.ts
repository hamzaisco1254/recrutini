import type { Answers, BigFiveDomain, BigFiveResult } from "../types";
import { IPIP_ITEMS } from "./items";

export const DOMAINS: BigFiveDomain[] = ["O", "C", "E", "A", "N"];

/**
 * Scoring of the IPIP-NEO-120.
 *
 * Each response is 1 (very inaccurate) to 5 (very accurate). Items keyed
 * "minus" are reversed (6 minus the response). A facet score is the sum of its
 * 4 items (4 to 20); a domain score is the sum of its 6 facets (24 to 120).
 *
 * These are raw scores. No norms are applied and no percentile is derived:
 * the published comparison samples are not Tunisian, and a percentile against
 * them would claim more than we know.
 *
 * Missing data: all 120 answers are required, no imputation.
 */
export function scoreIpip(answers: Answers): BigFiveResult {
  const domains = Object.fromEntries(
    DOMAINS.map((d) => [d, { sum: 0, facets: [0, 0, 0, 0, 0, 0] }]),
  ) as BigFiveResult["domains"];

  for (const item of IPIP_ITEMS) {
    const v = answers[item.id];
    if (!Number.isInteger(v) || v < 1 || v > 5) {
      throw new Error(`Missing or invalid answer for ${item.id}`);
    }
    const keyed = item.keyed === "minus" ? 6 - v : v;
    domains[item.domain].sum += keyed;
    domains[item.domain].facets[item.facet - 1] += keyed;
  }

  return { kind: "bigfive", domains };
}

/**
 * Where a raw score sits on the response scale itself, as the mean item
 * response after keying (1 to 5).
 *
 * This describes how the candidate answered, not how they compare with other
 * people: "mostly agreed with these statements" is a fact about the answers,
 * while "higher than most people" would need norms we do not have.
 */
export type Band = "lower" | "middle" | "higher";

export function band(sum: number, itemCount: number): Band {
  const mean = sum / itemCount;
  if (mean < 2.5) return "lower";
  if (mean > 3.5) return "higher";
  return "middle";
}
