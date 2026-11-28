import type { RiasecArea, ScaleOption } from "../types";

/**
 * O*NET Interest Profiler Short Form: the 60 work activities.
 *
 * Wording and order are the official ones, read on 28 November 2026 from the
 * O*NET Web Services reference listing of the Short Form questions
 * (services.onetcenter.org, "interestprofiler/questions", items 1 to 60) and
 * checked against the published form
 * (https://www.onetcenter.org/dl_tools/ipsf/Interest_Profiler.pdf).
 * The order runs through the six areas two items at a time: R, R, I, I, A, A,
 * S, S, E, E, C, C, five times.
 *
 * English only, on purpose. Under the O*NET Tools Developer License a
 * translation is "Adapted Material", and section 3(b) requires a validation
 * study before an adapted version is introduced. No French or Arabic version
 * of the Interest Profiler has been validated, so none is offered here. Do
 * not add a translation of these items without that study.
 *
 * Do not reword, reorder, add or drop an item either: that is a modification
 * of the instrument under the same clause, and it would need the same study.
 */

export const AREAS: RiasecArea[] = ["R", "I", "A", "S", "E", "C"];

const OFFICIAL: [RiasecArea, string][] = [
  ["R", "Build kitchen cabinets"],
  ["R", "Lay brick or tile"],
  ["I", "Develop a new medicine"],
  ["I", "Study ways to reduce water pollution"],
  ["A", "Write books or plays"],
  ["A", "Play a musical instrument"],
  ["S", "Teach an individual an exercise routine"],
  ["S", "Help people with personal or emotional problems"],
  ["E", "Buy and sell stocks and bonds"],
  ["E", "Manage a retail store"],
  ["C", "Develop a spreadsheet using computer software"],
  ["C", "Proofread records or forms"],
  ["R", "Repair household appliances"],
  ["R", "Raise fish in a fish hatchery"],
  ["I", "Conduct chemical experiments"],
  ["I", "Study the movement of planets"],
  ["A", "Compose or arrange music"],
  ["A", "Draw pictures"],
  ["S", "Give career guidance to people"],
  ["S", "Perform rehabilitation therapy"],
  ["E", "Operate a beauty salon or barber shop"],
  ["E", "Manage a department within a large company"],
  ["C", "Install software across computers on a large network"],
  ["C", "Operate a calculator"],
  ["R", "Assemble electronic parts"],
  ["R", "Drive a truck to deliver packages to offices and homes"],
  ["I", "Examine blood samples using a microscope"],
  ["I", "Investigate the cause of a fire"],
  ["A", "Create special effects for movies"],
  ["A", "Paint sets for plays"],
  ["S", "Do volunteer work at a non-profit organization"],
  ["S", "Teach children how to play sports"],
  ["E", "Start your own business"],
  ["E", "Negotiate business contracts"],
  ["C", "Keep shipping and receiving records"],
  ["C", "Calculate the wages of employees"],
  ["R", "Test the quality of parts before shipment"],
  ["R", "Repair and install locks"],
  ["I", "Develop a way to better predict the weather"],
  ["I", "Work in a biology lab"],
  ["A", "Write scripts for movies or television shows"],
  ["A", "Perform jazz or tap dance"],
  ["S", "Teach sign language to people who are deaf or hard of hearing"],
  ["S", "Help conduct a group therapy session"],
  ["E", "Represent a client in a lawsuit"],
  ["E", "Market a new line of clothing"],
  ["C", "Inventory supplies using a hand-held computer"],
  ["C", "Record rent payments"],
  ["R", "Set up and operate machines to make products"],
  ["R", "Put out forest fires"],
  ["I", "Invent a replacement for sugar"],
  ["I", "Do laboratory tests to identify diseases"],
  ["A", "Sing in a band"],
  ["A", "Edit movies"],
  ["S", "Take care of children at a day-care center"],
  ["S", "Teach a high-school class"],
  ["E", "Sell merchandise at a department store"],
  ["E", "Manage a clothing store"],
  ["C", "Keep inventory records"],
  ["C", "Stamp, sort, and distribute mail for an organization"],
];

export type OnetItem = { id: string; area: RiasecArea; text: string };

/** `ip1` to `ip60`: the number is the official item number. */
export const ONET_ITEMS: OnetItem[] = OFFICIAL.map(([area, text], i) => ({
  id: `ip${i + 1}`,
  area,
  text,
}));

/**
 * The five-point format of the computerised Short Form: "0 = strongly
 * dislike, 1 = dislike, 2 = unsure, 3 = like, and 4 = strongly like"
 * (O*NET Interest Profiler Manual, 2021, p. 32).
 */
export const ONET_SCALE: ScaleOption[] = [
  { value: 0, label: "Strongly dislike" },
  { value: 1, label: "Dislike" },
  { value: 2, label: "Unsure" },
  { value: 3, label: "Like" },
  { value: 4, label: "Strongly like" },
];
