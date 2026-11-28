import type { BigFiveDomain, L, ScaleOption } from "../types";
import raw from "./items.json";

/**
 * IPIP-NEO-120 (Johnson, 2014): 120 statements, 24 per domain, 4 per facet.
 *
 * The items come from the International Personality Item Pool, whose items
 * and scales are in the public domain. The item file, including the French
 * text, is taken from the MIT-licensed package
 * @alheimsins/b5-johnson-120-ipip-neo-pi-r (French translation credited there
 * to Mathew Gravel). The French version is a volunteer translation with no
 * validation evidence: the site labels it an adaptation.
 *
 * Administration order is the published order (q1 to q120), which cycles
 * through the domains N, E, O, A, C.
 */

export type IpipItem = {
  id: string;
  domain: BigFiveDomain;
  /** 1 to 6 within the domain. */
  facet: number;
  /** "minus" items are reverse-keyed at scoring. */
  keyed: "plus" | "minus";
  en: string;
  fr: string;
};

export const IPIP_ITEMS = raw as IpipItem[];

/**
 * The standard IPIP five-point accuracy format. The same labels are shown for
 * every item; reverse-keying happens at scoring, never on screen.
 */
export const IPIP_SCALE: L<ScaleOption[]> = {
  en: [
    { value: 1, label: "Very inaccurate" },
    { value: 2, label: "Moderately inaccurate" },
    { value: 3, label: "Neither accurate nor inaccurate" },
    { value: 4, label: "Moderately accurate" },
    { value: 5, label: "Very accurate" },
  ],
  fr: [
    { value: 1, label: "Très inexact" },
    { value: 2, label: "Plutôt inexact" },
    { value: 3, label: "Ni exact ni inexact" },
    { value: 4, label: "Plutôt exact" },
    { value: 5, label: "Très exact" },
  ],
};
