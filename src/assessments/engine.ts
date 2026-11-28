import "server-only";
import type { Locale } from "@/lib/i18n";
import type { Answers, AssessmentResult, InstrumentId, PublicItem, ScaleOption } from "./types";
import { ONET_ITEMS, ONET_SCALE } from "./onet-ip/items";
import { scoreOnet } from "./onet-ip/scoring";
import { IPIP_ITEMS, IPIP_SCALE } from "./ipip-neo-120/items";
import { scoreIpip } from "./ipip-neo-120/scoring";
import { AREA_LABEL, REASONING_ITEMS } from "./reasoning/items";
import { scoreReasoning } from "./reasoning/scoring";

/**
 * The one place that knows how each instrument is administered and scored.
 * Server-only: pages and actions ask it for the public form of an instrument,
 * check an incoming answer against it, and ask it for a score.
 */

export type PublicForm = {
  items: PublicItem[];
  /** Shared response scale, when every item uses the same one. */
  scale: ScaleOption[] | null;
};

export function publicForm(id: InstrumentId, locale: Locale): PublicForm {
  switch (id) {
    case "onet-ip-sf":
      return {
        // English only: see onet-ip/items.ts for why no translation exists.
        items: ONET_ITEMS.map((i) => ({ id: i.id, text: i.text })),
        scale: ONET_SCALE,
      };
    case "ipip-neo-120":
      return {
        items: IPIP_ITEMS.map((i) => ({ id: i.id, text: i[locale] })),
        scale: IPIP_SCALE[locale],
      };
    case "reasoning-practice":
      return {
        items: REASONING_ITEMS.map((i) => ({
          id: i.id,
          text: i.text[locale],
          group: AREA_LABEL[i.area][locale],
          mono: i.mono,
          options: i.options[locale].map((label, value) => ({ value, label })),
        })),
        scale: null,
      };
  }
}

/** Whether `value` is one of the responses `itemId` accepts. */
export function isValidAnswer(id: InstrumentId, itemId: string, value: number) {
  if (!Number.isInteger(value)) return false;
  const form = publicForm(id, "en");
  const item = form.items.find((i) => i.id === itemId);
  if (!item) return false;
  const options = item.options ?? form.scale ?? [];
  return options.some((o) => o.value === value);
}

export function itemIds(id: InstrumentId) {
  return publicForm(id, "en").items.map((i) => i.id);
}

/** Keep only answers that belong to this instrument and are valid for it. */
export function cleanAnswers(id: InstrumentId, raw: unknown): Answers {
  const out: Answers = {};
  if (!raw || typeof raw !== "object") return out;
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    if (typeof v === "number" && isValidAnswer(id, k, v)) out[k] = v;
  }
  return out;
}

export function score(id: InstrumentId, answers: Answers): AssessmentResult {
  switch (id) {
    case "onet-ip-sf":
      return scoreOnet(answers);
    case "ipip-neo-120":
      return scoreIpip(answers);
    case "reasoning-practice":
      return scoreReasoning(answers);
  }
}
