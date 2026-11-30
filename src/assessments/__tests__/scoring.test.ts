import { describe, expect, it } from "vitest";
import { makeCode, normalizeCode } from "../code";
import { PACK_LIST, PACKS, PREP_PACKS } from "@/lib/brand";
import { canStart, testState } from "@/lib/orientation-access";
import { isTokenShape, makeSpaceToken, readReport, spaceOpen } from "@/lib/orientation-space";
import { cleanAnswers, isValidAnswer, itemIds, publicForm, score } from "../engine";
import { INSTRUMENTS, adminLocale, statusOf } from "../registry";
import type { Answers, BigFiveResult, ReasoningResult, RiasecResult } from "../types";
import { AREAS, ONET_ITEMS, ONET_SCALE } from "../onet-ip/items";
import { interestCode, scoreOnet } from "../onet-ip/scoring";
import {
  AREA_FIELDS,
  AREA_WORK,
  JOB_ZONES,
  OCCUPATIONS,
  ONET_ATTRIBUTION,
  ONET_DB_VERSION,
} from "../onet-ip/content";
import { IPIP_ITEMS, IPIP_SCALE } from "../ipip-neo-120/items";
import { DOMAINS, band, scoreIpip } from "../ipip-neo-120/scoring";
import { DOMAIN_CONTENT } from "../ipip-neo-120/content";
import { REASONING_ITEMS } from "../reasoning/items";
import { REASONING_KEY } from "../reasoning/key";
import { scoreReasoning } from "../reasoning/scoring";

const fill = (ids: string[], v: number | ((id: string) => number)): Answers =>
  Object.fromEntries(ids.map((id) => [id, typeof v === "function" ? v(id) : v]));

describe("O*NET Interest Profiler Short Form", () => {
  const ids = ONET_ITEMS.map((i) => i.id);
  const areaOf = Object.fromEntries(ONET_ITEMS.map((i) => [i.id, i.area]));
  const lastOf = (area: string) => ONET_ITEMS.filter((i) => i.area === area).at(-1)!.id;

  it("has the 60 official items, 10 per area", () => {
    expect(ONET_ITEMS).toHaveLength(60);
    expect(new Set(ids).size).toBe(60);
    expect(new Set(ONET_ITEMS.map((i) => i.text)).size).toBe(60);
    for (const a of AREAS) expect(ONET_ITEMS.filter((i) => i.area === a)).toHaveLength(10);
    expect(ONET_ITEMS[0]).toEqual({ id: "ip1", area: "R", text: "Build kitchen cabinets" });
    expect(ONET_ITEMS[59]).toEqual({
      id: "ip60",
      area: "C",
      text: "Stamp, sort, and distribute mail for an organization",
    });
  });

  it("is administered in the official order: two items per area in turn", () => {
    const cycle = ["R", "R", "I", "I", "A", "A", "S", "S", "E", "E", "C", "C"];
    ONET_ITEMS.forEach((item, i) => expect(item.area).toBe(cycle[i % 12]));
    expect(ids.slice(0, 3)).toEqual(["ip1", "ip2", "ip3"]);
  });

  it("exists in English only: the licence forbids an unvalidated translation", () => {
    expect(publicForm("onet-ip-sf", "fr")).toEqual(publicForm("onet-ip-sf", "en"));
    const meta = INSTRUMENTS.find((i) => i.id === "onet-ip-sf")!;
    expect(meta.languages).toEqual(["en"]);
    expect(meta.validation.fr).toBeUndefined();
    expect(adminLocale(meta, "fr")).toBe("en");
    expect(meta.prompt?.fr).toBe(meta.prompt?.en);
    expect(meta.instructions.fr).toEqual(meta.instructions.en);
  });

  it("carries the notices its licences require", () => {
    const meta = INSTRUMENTS.find((i) => i.id === "onet-ip-sf")!;
    for (const text of [meta.attribution!.en, ONET_ATTRIBUTION.en]) {
      expect(text).toContain("O*NET Career Exploration Tools");
      expect(text).toContain("Used under the O*NET Tools Developer License.");
      expect(text).toContain(`O*NET ${ONET_DB_VERSION} Database`);
      expect(text).toContain("Used under the CC BY 4.0 license.");
      expect(text).toContain("Recrutini has modified all or some of this information.");
      expect(text).toContain("USDOL/ETA has not approved, endorsed, or tested these modifications.");
    }
    expect(meta.modifications!.en.join(" ")).toContain("will not be liable to any third party or end-user");
    expect(meta.modifications!.fr.join(" ")).toContain("will not be liable to any third party or end-user");
  });

  it("uses the 0 to 4 response format of the manual", () => {
    expect(ONET_SCALE.map((o) => o.value)).toEqual([0, 1, 2, 3, 4]);
    expect(ONET_SCALE.map((o) => o.label)).toEqual(["Strongly dislike", "Dislike", "Unsure", "Like", "Strongly like"]);
  });

  it("sums each area to a 0 to 40 score", () => {
    expect(scoreOnet(fill(ids, 4)).scores).toEqual({ R: 40, I: 40, A: 40, S: 40, E: 40, C: 40 });
    expect(scoreOnet(fill(ids, 0)).scores).toEqual({ R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 });
  });

  it("scores a known answer sheet by hand", () => {
    // S = 4 on every item, E = 3, A = 2, the rest 1, plus one item nudged.
    const per: Record<string, number> = { S: 4, E: 3, A: 2, R: 1, I: 1, C: 1 };
    const sheet = fill(ids, (id) => per[areaOf[id]]);
    sheet[lastOf("C")] = 0;
    const r = scoreOnet(sheet);
    expect(r.scores).toEqual({ R: 10, I: 10, A: 20, S: 40, E: 30, C: 9 });
    expect(r.ranked).toEqual(["S", "E", "A", "R", "I", "C"]);
    expect(interestCode(r)).toBe("SEA");
    expect(r.ties).toEqual([]);
    expect(r.flat).toBe(false);
  });

  it("reports ties that touch the top three and does not break them silently", () => {
    const per: Record<string, number> = { S: 4, E: 3, A: 3, R: 1, I: 1, C: 0 };
    const r = scoreOnet(fill(ids, (id) => per[areaOf[id]]));
    expect(r.ties).toEqual([["A", "E"]]);
    // R and I tie too, but below the code: not reported.
    expect(r.ranked.slice(0, 3)).toEqual(["S", "A", "E"]);
  });

  it("flags a flat profile as not interpretable", () => {
    expect(scoreOnet(fill(ids, 2)).flat).toBe(true);
  });

  it("refuses an incomplete or invalid sheet instead of imputing", () => {
    const sheet = fill(ids, 2);
    delete sheet.ip1;
    expect(() => scoreOnet(sheet)).toThrow(/ip1\b/);
    expect(() => scoreOnet({ ...fill(ids, 2), ip15: 5 })).toThrow(/ip15/);
    expect(() => scoreOnet({ ...fill(ids, 2), ip15: 1.5 })).toThrow(/ip15/);
  });

  it("lists occupations in the four job zones of the O*NET 31.0 database, in both languages", () => {
    expect(JOB_ZONES.map((z) => z.zone)).toEqual([2, 3, 4, 5]);
    const titles = new Set<string>();
    for (const a of AREAS) {
      expect(OCCUPATIONS[a].length).toBeGreaterThan(8);
      for (const [zone, en, fr] of OCCUPATIONS[a]) {
        expect([2, 3, 4, 5]).toContain(zone);
        expect(en && fr).toBeTruthy();
        expect(titles.has(en)).toBe(false);
        titles.add(en);
      }
    }
    // Corrections made when the list was checked against the database.
    expect(OCCUPATIONS.I.some(([zone, en]) => en === "Veterinarians" && zone === 5)).toBe(true);
    expect(OCCUPATIONS.R.some(([, en]) => en === "Veterinarians")).toBe(false);
    expect(OCCUPATIONS.E.some(([zone, en]) => en === "Real Estate Sales Agents" && zone === 2)).toBe(true);
  });

  it("describes each area in both languages", () => {
    for (const a of AREAS) {
      for (const text of [AREA_WORK[a], AREA_FIELDS[a]]) {
        expect(text.en.length).toBeGreaterThan(20);
        expect(text.fr.length).toBeGreaterThan(20);
      }
    }
  });
});

describe("IPIP-NEO-120", () => {
  const ids = IPIP_ITEMS.map((i) => i.id);

  it("has 120 items: 24 per domain, 4 per facet, in both languages", () => {
    expect(IPIP_ITEMS).toHaveLength(120);
    expect(new Set(ids).size).toBe(120);
    for (const d of DOMAINS) {
      expect(IPIP_ITEMS.filter((i) => i.domain === d)).toHaveLength(24);
      for (let f = 1; f <= 6; f++) {
        expect(IPIP_ITEMS.filter((i) => i.domain === d && i.facet === f)).toHaveLength(4);
      }
      expect(DOMAIN_CONTENT[d].facets).toHaveLength(6);
    }
    for (const i of IPIP_ITEMS) expect(i.en && i.fr).toBeTruthy();
    expect(IPIP_SCALE.en.map((o) => o.value)).toEqual([1, 2, 3, 4, 5]);
  });

  it("keeps the French text of the two political items aligned with their keying", () => {
    const q28 = IPIP_ITEMS.find((i) => i.id === "q28")!;
    const q88 = IPIP_ITEMS.find((i) => i.id === "q88")!;
    // q28 is the liberal item (keyed plus), q88 the conservative one (keyed
    // minus). The upstream French file had the two texts the wrong way round.
    expect([q28.keyed, q88.keyed]).toEqual(["plus", "minus"]);
    expect(q28.en).toContain("liberal");
    expect(q28.fr).toContain("libérales");
    expect(q88.en).toContain("conservative");
    expect(q88.fr).toContain("traditionnelles");
  });

  it("gives the scale midpoint when every answer is neutral", () => {
    const r = scoreIpip(fill(ids, 3));
    for (const d of DOMAINS) {
      expect(r.domains[d].sum).toBe(72);
      expect(r.domains[d].facets).toEqual([12, 12, 12, 12, 12, 12]);
    }
  });

  it("reverses minus-keyed items", () => {
    const minus = IPIP_ITEMS.find((i) => i.keyed === "minus")!;
    const plus = IPIP_ITEMS.find((i) => i.keyed === "plus" && i.domain === minus.domain && i.facet !== minus.facet)!;
    const base = scoreIpip(fill(ids, 3));
    const a = scoreIpip({ ...fill(ids, 3), [minus.id]: 5 });
    const b = scoreIpip({ ...fill(ids, 3), [plus.id]: 5 });
    // "Very accurate" on a reversed item lowers the score by 2 from neutral.
    expect(a.domains[minus.domain].sum).toBe(base.domains[minus.domain].sum - 2);
    expect(a.domains[minus.domain].facets[minus.facet - 1]).toBe(10);
    expect(b.domains[plus.domain].sum).toBe(base.domains[plus.domain].sum + 2);
  });

  it("reaches the extremes only with fully keyed answers", () => {
    const high = scoreIpip(fill(ids, (id) => (IPIP_ITEMS.find((i) => i.id === id)!.keyed === "plus" ? 5 : 1)));
    const low = scoreIpip(fill(ids, (id) => (IPIP_ITEMS.find((i) => i.id === id)!.keyed === "plus" ? 1 : 5)));
    for (const d of DOMAINS) {
      expect(high.domains[d].sum).toBe(120);
      expect(low.domains[d].sum).toBe(24);
      expect(high.domains[d].facets).toEqual([20, 20, 20, 20, 20, 20]);
    }
  });

  it("answering 'very accurate' everywhere is not a high score", () => {
    // Acquiescence check: a domain's score depends on its plus/minus balance.
    const r = scoreIpip(fill(ids, 5));
    for (const d of DOMAINS) {
      const items = IPIP_ITEMS.filter((i) => i.domain === d);
      const plus = items.filter((i) => i.keyed === "plus").length;
      expect(r.domains[d].sum).toBe(plus * 5 + (24 - plus) * 1);
    }
  });

  it("refuses an incomplete or invalid sheet", () => {
    const sheet = fill(ids, 3);
    delete sheet.q120;
    expect(() => scoreIpip(sheet)).toThrow(/q120/);
    expect(() => scoreIpip({ ...fill(ids, 3), q7: 0 })).toThrow(/q7/);
  });

  it("describes position on the response scale in three bands", () => {
    expect(band(24, 24)).toBe("lower");
    expect(band(59, 24)).toBe("lower"); // mean 2.46
    expect(band(60, 24)).toBe("middle"); // mean 2.5
    expect(band(84, 24)).toBe("middle"); // mean 3.5
    expect(band(85, 24)).toBe("higher");
  });
});

describe("Reasoning practice", () => {
  const ids = REASONING_ITEMS.map((i) => i.id);
  const perfect = fill(ids, (id) => REASONING_KEY[id].answer);

  it("has 18 items, 6 per area, each with one keyed option in both languages", () => {
    expect(REASONING_ITEMS).toHaveLength(18);
    expect(Object.keys(REASONING_KEY).sort()).toEqual([...ids].sort());
    for (const item of REASONING_ITEMS) {
      expect(item.options.en.length).toBe(item.options.fr.length);
      expect(new Set(item.options.en).size).toBe(item.options.en.length);
      const k = REASONING_KEY[item.id].answer;
      expect(k).toBeGreaterThanOrEqual(0);
      expect(k).toBeLessThan(item.options.en.length);
    }
  });

  it("keys the answers the items actually have", () => {
    const right = (id: string) => REASONING_ITEMS.find((i) => i.id === id)!.options.en[REASONING_KEY[id].answer];
    expect(right("num1")).toBe(String(24 * 2));
    expect(right("num2")).toBe(String(6 * 6 + 1)); // n squared plus one
    expect(right("num3")).toBe("1,020 dt"); // 1200 * 0.85
    expect(1200 * 0.85).toBe(1020);
    expect(right("num4")).toBe(String((12 / (4 * 3)) * 6 * 5));
    expect(right("num5")).toBe(String(3 / 3));
    expect(right("num6")).toBe("4% lower");
    expect(Math.round(100 * 1.2 * 0.8)).toBe(96);
    expect(right("ver1")).toBe("weight");
    expect(right("ver2")).toBe("abundant");
    expect(right("ver3")).toBe("Sami is not an intern in the team");
    expect(right("ver4")).toBe("Some reports are flagged");
    expect(right("ver5")).toBe("book");
    expect(right("ver6")).toBe("The client could not be on site on Tuesday");
    expect(right("log1")).toBe("I");
    expect(right("log2")).toBe(String(12 + 5));
    expect(right("log3")).toBe("EV");
    expect(right("log4")).toBe("5I");
    expect(right("log5")).toBe("30");
    expect(right("log6")).toBe("Bilel");
  });

  it("counts correct answers per area", () => {
    const r = scoreReasoning(perfect);
    expect(r.areas).toEqual({
      numerical: { correct: 6, total: 6 },
      verbal: { correct: 6, total: 6 },
      logical: { correct: 6, total: 6 },
    });
    expect(r.items.every((i) => i.correct)).toBe(true);
  });

  it("counts a skipped item as not solved and records it as skipped", () => {
    const sheet = { ...perfect };
    delete sheet.num1;
    sheet.ver1 = (REASONING_KEY.ver1.answer + 1) % 4;
    const r = scoreReasoning(sheet);
    expect(r.areas.numerical.correct).toBe(5);
    expect(r.areas.verbal.correct).toBe(5);
    expect(r.items.find((i) => i.id === "num1")).toEqual({ id: "num1", chosen: null, correct: false });
    expect(scoreReasoning({}).areas.logical).toEqual({ correct: 0, total: 6 });
  });

  it("rejects an answer outside the options", () => {
    expect(() => scoreReasoning({ num1: 9 })).toThrow(/num1/);
  });
});

describe("Engine and registry", () => {
  it("serves exactly the number of items each instrument declares", () => {
    for (const meta of INSTRUMENTS) {
      for (const locale of ["en", "fr"] as const) {
        expect(publicForm(meta.id, locale).items).toHaveLength(meta.itemCount);
      }
    }
    expect(new Set(INSTRUMENTS.map((i) => i.slug)).size).toBe(INSTRUMENTS.length);
  });

  it("never sends a key, an explanation or a scale name to the browser", () => {
    for (const meta of INSTRUMENTS) {
      const sent = JSON.stringify(publicForm(meta.id, "en"));
      expect(sent).not.toMatch(/"answer"|"why"|"keyed"|"domain"|"facet"|"area"/);
    }
    for (const id of Object.keys(REASONING_KEY)) {
      const why = REASONING_KEY[id].why.en;
      expect(JSON.stringify(publicForm("reasoning-practice", "en"))).not.toContain(why);
    }
  });

  it("validates answers against the instrument", () => {
    expect(isValidAnswer("onet-ip-sf", "ip1", 4)).toBe(true);
    expect(isValidAnswer("onet-ip-sf", "ip1", 5)).toBe(false);
    expect(isValidAnswer("onet-ip-sf", "ip61", 3)).toBe(false);
    expect(isValidAnswer("onet-ip-sf", "q1", 3)).toBe(false);
    expect(isValidAnswer("ipip-neo-120", "q1", 0)).toBe(false);
    expect(isValidAnswer("ipip-neo-120", "q1", 5)).toBe(true);
    expect(isValidAnswer("reasoning-practice", "num1", 3)).toBe(true);
    expect(isValidAnswer("reasoning-practice", "num1", 4)).toBe(false);
    expect(cleanAnswers("onet-ip-sf", { ip1: 4, ip2: 9, bogus: 1, ip3: "3", __proto__: 2 })).toEqual({ ip1: 4 });
    expect(cleanAnswers("onet-ip-sf", null)).toEqual({});
  });

  it("scores through the engine with the right result kind", () => {
    expect((score("onet-ip-sf", fill(itemIds("onet-ip-sf"), 2)) as RiasecResult).kind).toBe("riasec");
    expect((score("ipip-neo-120", fill(itemIds("ipip-neo-120"), 3)) as BigFiveResult).kind).toBe("bigfive");
    expect((score("reasoning-practice", {}) as ReasoningResult).kind).toBe("reasoning");
  });

  it("never labels a translation or an original exercise as validated", () => {
    for (const meta of INSTRUMENTS) {
      // Every language the items exist in has a stated status, and no other.
      expect(Object.keys(meta.validation).sort()).toEqual([...meta.languages].sort());
      if (meta.developer === "Recrutini") {
        for (const lang of meta.languages) expect(meta.validation[lang]).toBe("experimental");
      } else {
        // Only the original English version of a published instrument may be
        // called validated. A French version, where one exists, is an adaptation.
        if (meta.validation.fr !== undefined) expect(meta.validation.fr).toBe("adapted");
      }
      for (const lang of ["en", "fr"] as const) {
        expect(["validated", "adapted", "experimental"]).toContain(statusOf(meta, lang));
      }
    }
  });
});

describe("Access codes", () => {
  it("makes codes in the AS-XXXX-XXXX shape from an unambiguous alphabet", () => {
    for (let i = 0; i < 200; i++) {
      const code = makeCode();
      expect(code).toMatch(/^AS-[A-HJ-NP-Z2-9]{4}-[A-HJ-NP-Z2-9]{4}$/);
      expect(normalizeCode(code)).toBe(code);
    }
  });

  it("accepts a code however it is typed and rejects what cannot be one", () => {
    expect(normalizeCode("as 7kq2 m9xd")).toBe("AS-7KQ2-M9XD");
    expect(normalizeCode("7KQ2M9XD")).toBe("AS-7KQ2-M9XD");
    expect(normalizeCode("AS-7KQ2-M9X")).toBeNull();
    expect(normalizeCode("AS-7KQ2-M9X0")).toBeNull(); // 0 is not in the alphabet
    expect(normalizeCode("")).toBeNull();
  });
});

describe("Packs", () => {
  it("offers three preparation packs and one orientation service", () => {
    expect(PREP_PACKS.map((p) => p.key)).toEqual(["CV_LINKEDIN", "INTERVIEW", "FULL"]);
    expect(PACK_LIST.map((p) => p.key)).toEqual(["CV_LINKEDIN", "INTERVIEW", "FULL", "ORIENTATION"]);
    expect(PACKS.ORIENTATION.price).toBe(100);
    expect(PACKS.ORIENTATION.track).toBe("orient");
    // A session is booked with it, so it needs a slot like the interview packs.
    expect(PACKS.ORIENTATION.includesInterview).toBe(true);
  });

  it("keeps the free student offer to the preparation packs", () => {
    for (const p of PREP_PACKS) expect(p.studentFree).toBe(true);
    expect(PACKS.ORIENTATION.studentFree).toBe(false);
  });
});

describe("Who may start a test", () => {
  const client = { ref: "RC-AAA-111", paid: true, approved: ["onet-ip-sf"], admin: false };

  it("opens only the tests the psychologist opened, for a paid client", () => {
    expect(canStart(client, "onet-ip-sf")).toBe(true);
    expect(canStart(client, "ipip-neo-120")).toBe(false);
    expect(canStart({ ...client, paid: false }, "onet-ip-sf")).toBe(false);
    expect(canStart(null, "onet-ip-sf")).toBe(false);
  });

  it("lets the admin try any test", () => {
    expect(canStart({ ref: null, paid: false, approved: [], admin: true }, "reasoning-practice")).toBe(true);
  });

  it("tells the client where each test stands", () => {
    const order = { payment: "PAID", status: "NEW", approvedTests: ["onet-ip-sf"] };
    expect(testState(order, "onet-ip-sf")).toBe("open");
    expect(testState(order, "ipip-neo-120")).toBe("wait");
    expect(testState({ ...order, payment: "UNPAID" }, "onet-ip-sf")).toBe("pay");
    expect(testState({ ...order, status: "CANCELLED" }, "onet-ip-sf")).toBe("pay");
  });
});

describe("Orientation space link", () => {
  it("makes unguessable, URL-safe tokens of a fixed shape", () => {
    const seen = new Set<string>();
    for (let i = 0; i < 200; i++) {
      const t = makeSpaceToken();
      expect(isTokenShape(t)).toBe(true);
      seen.add(t);
    }
    expect(seen.size).toBe(200);
    expect(isTokenShape("short")).toBe(false);
    expect(isTokenShape("../../etc/passwd/xxxxxxxxxx")).toBe(false);
  });

  it("opens only for a paid, live orientation order", () => {
    expect(spaceOpen({ pack: "ORIENTATION", payment: "PAID", status: "IN_PROGRESS" })).toBe(true);
    expect(spaceOpen({ pack: "ORIENTATION", payment: "UNPAID", status: "NEW" })).toBe(false);
    expect(spaceOpen({ pack: "ORIENTATION", payment: "REFUNDED", status: "NEW" })).toBe(false);
    expect(spaceOpen({ pack: "ORIENTATION", payment: "PAID", status: "CANCELLED" })).toBe(false);
    expect(spaceOpen({ pack: "FULL", payment: "PAID", status: "NEW" })).toBe(false);
  });

  it("reads a stored report and ignores anything unexpected", () => {
    expect(readReport(null)).toEqual({});
    expect(readReport({ summary: "s", gap: 3, published: "yes", evil: "x" })).toEqual({ summary: "s" });
    expect(readReport({ directions: "d", published: true })).toEqual({ directions: "d", published: true });
  });
});
