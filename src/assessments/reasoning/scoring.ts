import "server-only";
import type { Answers, ReasoningArea, ReasoningResult } from "../types";
import { REASONING_ITEMS } from "./items";
import { REASONING_KEY } from "./key";

/**
 * Scoring of the reasoning practice: a count of correct answers per area.
 *
 * Criterion-referenced only. There is no norm group, so there is no
 * percentile, no standard score and no statement about ability.
 *
 * Missing data: a skipped item is recorded as skipped and counts as not
 * correct. An answer outside the item's options is rejected.
 */
export function scoreReasoning(answers: Answers): ReasoningResult {
  const areas: Record<ReasoningArea, { correct: number; total: number }> = {
    numerical: { correct: 0, total: 0 },
    verbal: { correct: 0, total: 0 },
    logical: { correct: 0, total: 0 },
  };
  const items: ReasoningResult["items"] = [];

  for (const item of REASONING_ITEMS) {
    const key = REASONING_KEY[item.id];
    if (!key) throw new Error(`No key for ${item.id}`);
    const raw = answers[item.id];
    const answered = raw !== undefined && raw !== null;
    if (answered && (!Number.isInteger(raw) || raw < 0 || raw >= item.options.en.length)) {
      throw new Error(`Invalid answer for ${item.id}`);
    }
    const correct = answered && raw === key.answer;
    areas[item.area].total += 1;
    if (correct) areas[item.area].correct += 1;
    items.push({ id: item.id, chosen: answered ? raw : null, correct });
  }

  return { kind: "reasoning", areas, items };
}
