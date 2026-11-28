import type { Locale } from "@/lib/i18n";

/**
 * The Assessment Center, in five separate layers.
 *
 *   content         items and response scales, per language      (<instrument>/items.ts)
 *   administration  how items are shown and answers are saved    (components/assessments/Runner.tsx)
 *   scoring         pure functions from answers to scores        (<instrument>/scoring.ts)
 *   interpretation  what a score can and cannot be said to mean  (<instrument>/content.ts)
 *   reporting       the page a candidate reads                   (components/assessments/Report*.tsx)
 *
 * An instrument is one folder plus one entry in registry.ts. Removing it is
 * the same two steps in reverse; nothing else in the site knows its name.
 */

export type L<T = string> = Record<Locale, T>;

export type InstrumentId = "onet-ip-sf" | "ipip-neo-120" | "reasoning-practice";

export type CategoryId = "career" | "personality" | "cognitive" | "situations";

/**
 * What we are entitled to say about a given language version.
 *
 *  validated     the published instrument, administered as documented, with
 *                peer-reviewed reliability and validity evidence
 *  adapted       a translation or modification of a validated instrument that
 *                has not itself been validated
 *  experimental  written by Recrutini, with no psychometric evidence yet
 */
export type ValidationStatus = "validated" | "adapted" | "experimental";

export type Reference = { text: string; url?: string };

export type ScaleOption = { value: number; label: string };

/** An item as the browser sees it. Never carries a key or a scale name. */
export type PublicItem = {
  id: string;
  text: string;
  /** Shown above the item, for instruments whose items come in named sets. */
  group?: string;
  /** Per-item options. When absent, the instrument's shared scale applies. */
  options?: ScaleOption[];
  /** Monospace rendering for series and patterns. */
  mono?: boolean;
};

export type InstrumentMeta = {
  id: InstrumentId;
  /** URL segment, the same in both languages. */
  slug: string;
  /** Version of items plus scoring. Stored with every session. */
  version: string;
  category: CategoryId;
  itemCount: number;
  minutes: string;
  developer: string;
  /**
   * Languages in which the items themselves exist. A candidate browsing in a
   * language that is not listed sits the instrument in the first one, and is
   * told so before starting.
   */
  languages: Locale[];
  /** Status of each language version of the items. Keyed by item language. */
  validation: Partial<L<ValidationStatus>>;
  /** Shown to a candidate browsing in that language. */
  validationNote: L;
  title: L;
  /** The official name of the instrument, shown under our own title. */
  officialName: string;
  summary: L;
  measures: L<string[]>;
  useful: L<string[]>;
  population: L;
  limitations: L<string[]>;
  licence: L;
  /** A notice the licence obliges us to show wherever the content appears. */
  attribution?: L;
  /**
   * What we changed in a licensed instrument, with the disclaimer its licence
   * requires. Shown on the information page under "Modifications and
   * disclaimers".
   */
  modifications?: L<string[]>;
  references: Reference[];
  /** The question each item answers, shown above it. */
  prompt?: L;
  /** Read to the candidate before the first item. */
  instructions: L<string[]>;
  /** Whether every item must be answered before scoring. */
  requireAll: boolean;
};

/* ---------- results, as stored in AssessmentSession.result ---------- */

export type RiasecArea = "R" | "I" | "A" | "S" | "E" | "C";

export type RiasecResult = {
  kind: "riasec";
  /** Raw sum per area, 0 to 40. */
  scores: Record<RiasecArea, number>;
  /** Areas from highest to lowest raw score. Ties keep RIASEC order. */
  ranked: RiasecArea[];
  /** Groups of areas that share a score within the top three positions. */
  ties: RiasecArea[][];
  /** True when the six scores are identical: no profile can be read. */
  flat: boolean;
};

export type BigFiveDomain = "O" | "C" | "E" | "A" | "N";

export type BigFiveResult = {
  kind: "bigfive";
  domains: Record<
    BigFiveDomain,
    {
      /** Raw sum of 24 items after reverse-keying, 24 to 120. */
      sum: number;
      /** Six facets in order, each the raw sum of 4 items, 4 to 20. */
      facets: number[];
    }
  >;
};

export type ReasoningArea = "numerical" | "verbal" | "logical";

export type ReasoningResult = {
  kind: "reasoning";
  areas: Record<ReasoningArea, { correct: number; total: number }>;
  /** Per item: what was chosen (null when skipped) and whether it was right. */
  items: { id: string; chosen: number | null; correct: boolean }[];
};

export type AssessmentResult = RiasecResult | BigFiveResult | ReasoningResult;

/** Item id to the response value chosen. */
export type Answers = Record<string, number>;
