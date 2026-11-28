import type { L, ReasoningArea } from "../types";

/**
 * Recrutini reasoning practice: 18 original items.
 *
 * Written by Recrutini. NOT a validated test. No item has been piloted, no
 * reliability or validity has been estimated, and no item is copied or adapted
 * from a commercial test. The site labels the module "experimental practice"
 * and reports a raw count of correct answers, nothing else.
 *
 * This file holds only what the candidate sees. Keys and explanations are in
 * key.ts, which is server-only.
 */

export type ReasoningItem = {
  id: string;
  area: ReasoningArea;
  text: L;
  options: L<string[]>;
  /** Series and patterns read better in a monospace face. */
  mono?: boolean;
};

export const REASONING_AREAS: ReasoningArea[] = ["numerical", "verbal", "logical"];

export const AREA_LABEL: Record<ReasoningArea, L> = {
  numerical: { en: "Numerical reasoning", fr: "Raisonnement numérique" },
  verbal: { en: "Verbal reasoning", fr: "Raisonnement verbal" },
  logical: { en: "Logical reasoning", fr: "Raisonnement logique" },
};

const same = (o: string[]): L<string[]> => ({ en: o, fr: o });

export const REASONING_ITEMS: ReasoningItem[] = [
  /* ---------- numerical ---------- */
  {
    id: "num1",
    area: "numerical",
    mono: true,
    text: { en: "Which number comes next?  3, 6, 12, 24, ?", fr: "Quel nombre vient ensuite ?  3, 6, 12, 24, ?" },
    options: same(["36", "42", "48", "54"]),
  },
  {
    id: "num2",
    area: "numerical",
    mono: true,
    text: { en: "Which number comes next?  2, 5, 10, 17, 26, ?", fr: "Quel nombre vient ensuite ?  2, 5, 10, 17, 26, ?" },
    options: same(["31", "33", "35", "37"]),
  },
  {
    id: "num3",
    area: "numerical",
    text: {
      en: "A training budget of 1,200 dt is cut by 15%. What is the new budget?",
      fr: "Un budget de formation de 1 200 dt est réduit de 15 %. Quel est le nouveau budget ?",
    },
    options: {
      en: ["1,020 dt", "1,050 dt", "1,080 dt", "1,185 dt"],
      fr: ["1 020 dt", "1 050 dt", "1 080 dt", "1 185 dt"],
    },
  },
  {
    id: "num4",
    area: "numerical",
    text: {
      en: "4 technicians install 12 units in 3 days. Working at the same rate, how many units do 6 technicians install in 5 days?",
      fr: "4 techniciens installent 12 unités en 3 jours. Au même rythme, combien d'unités 6 techniciens installent-ils en 5 jours ?",
    },
    options: same(["18", "24", "30", "36"]),
  },
  {
    id: "num5",
    area: "numerical",
    mono: true,
    text: { en: "Which number comes next?  81, 27, 9, 3, ?", fr: "Quel nombre vient ensuite ?  81, 27, 9, 3, ?" },
    options: { en: ["0", "1", "1.5", "2"], fr: ["0", "1", "1,5", "2"] },
  },
  {
    id: "num6",
    area: "numerical",
    text: {
      en: "A price goes up by 20%, then the new price goes down by 20%. Compared with the original price, the final price is:",
      fr: "Un prix augmente de 20 %, puis le nouveau prix baisse de 20 %. Par rapport au prix de départ, le prix final est :",
    },
    options: {
      en: ["4% lower", "the same", "2% lower", "4% higher"],
      fr: ["4 % plus bas", "identique", "2 % plus bas", "4 % plus haut"],
    },
  },

  /* ---------- verbal ---------- */
  {
    id: "ver1",
    area: "verbal",
    text: {
      en: "Thermometer is to temperature as scale is to:",
      fr: "Thermomètre est à température ce que balance est à :",
    },
    options: {
      en: ["height", "weight", "kitchen", "balance"],
      fr: ["taille", "poids", "cuisine", "équilibre"],
    },
  },
  {
    id: "ver2",
    area: "verbal",
    text: {
      en: "Which word is closest to the opposite of \"scarce\"?",
      fr: "Quel mot est le plus proche du contraire de « rare » ?",
    },
    options: {
      en: ["precious", "expensive", "abundant", "tiny"],
      fr: ["précieux", "coûteux", "abondant", "minuscule"],
    },
  },
  {
    id: "ver3",
    area: "verbal",
    text: {
      en: "All interns in the team attended the training. Sami did not attend the training. Which statement must be true?",
      fr: "Tous les stagiaires de l'équipe ont suivi la formation. Sami n'a pas suivi la formation. Quelle affirmation est forcément vraie ?",
    },
    options: {
      en: [
        "Sami will attend the next training",
        "Nothing can be concluded about Sami",
        "Sami is not an intern in the team",
        "Sami is an intern who was absent",
      ],
      fr: [
        "Sami suivra la prochaine formation",
        "On ne peut rien conclure sur Sami",
        "Sami n'est pas un stagiaire de l'équipe",
        "Sami est un stagiaire qui était absent",
      ],
    },
  },
  {
    id: "ver4",
    area: "verbal",
    text: {
      en: "Some reports are late. All late reports are flagged. Which statement must be true?",
      fr: "Certains rapports sont en retard. Tous les rapports en retard sont signalés. Quelle affirmation est forcément vraie ?",
    },
    options: {
      en: [
        "All reports are flagged",
        "All flagged reports are late",
        "No report is flagged",
        "Some reports are flagged",
      ],
      fr: [
        "Tous les rapports sont signalés",
        "Tous les rapports signalés sont en retard",
        "Aucun rapport n'est signalé",
        "Certains rapports sont signalés",
      ],
    },
  },
  {
    id: "ver5",
    area: "verbal",
    text: { en: "Petal is to flower as page is to:", fr: "Pétale est à fleur ce que page est à :" },
    options: {
      en: ["book", "word", "paper", "library"],
      fr: ["livre", "mot", "papier", "bibliothèque"],
    },
  },
  {
    id: "ver6",
    area: "verbal",
    text: {
      en: "\"The on-site meeting was moved from Tuesday to Thursday because the client could not travel before Wednesday.\" Which statement is supported by this sentence?",
      fr: "« La réunion sur site a été déplacée de mardi à jeudi parce que le client ne pouvait pas se déplacer avant mercredi. » Quelle affirmation est appuyée par cette phrase ?",
    },
    options: {
      en: [
        "The client asked to cancel the meeting",
        "The client could not be on site on Tuesday",
        "The meeting was shortened",
        "The client lives abroad",
      ],
      fr: [
        "Le client a demandé d'annuler la réunion",
        "Le client ne pouvait pas être sur site mardi",
        "La réunion a été raccourcie",
        "Le client vit à l'étranger",
      ],
    },
  },

  /* ---------- logical ---------- */
  {
    id: "log1",
    area: "logical",
    mono: true,
    text: { en: "Which letter comes next?  A, C, E, G, ?", fr: "Quelle lettre vient ensuite ?  A, C, E, G, ?" },
    options: same(["I", "J", "K", "L"]),
  },
  {
    id: "log2",
    area: "logical",
    mono: true,
    text: { en: "Which number comes next?  2, 3, 5, 8, 12, ?", fr: "Quel nombre vient ensuite ?  2, 3, 5, 8, 12, ?" },
    options: same(["15", "16", "17", "18"]),
  },
  {
    id: "log3",
    area: "logical",
    mono: true,
    text: { en: "Which pair comes next?  AZ, BY, CX, DW, ?", fr: "Quelle paire vient ensuite ?  AZ, BY, CX, DW, ?" },
    options: same(["EU", "EV", "EW", "FV"]),
  },
  {
    id: "log4",
    area: "logical",
    mono: true,
    text: { en: "Which term comes next?  1A, 2C, 3E, 4G, ?", fr: "Quel terme vient ensuite ?  1A, 2C, 3E, 4G, ?" },
    options: same(["4I", "5H", "5J", "5I"]),
  },
  {
    id: "log5",
    area: "logical",
    mono: true,
    text: {
      en: "One number breaks the rule of this series. Which one?  2, 4, 8, 16, 30, 64",
      fr: "Un nombre ne respecte pas la règle de cette série. Lequel ?  2, 4, 8, 16, 30, 64",
    },
    options: same(["8", "16", "30", "64"]),
  },
  {
    id: "log6",
    area: "logical",
    text: {
      en: "Four candidates are interviewed one after another. Amira is interviewed before Bilel. Chaima is interviewed after Bilel. Dorra is interviewed before Amira. Who is interviewed third?",
      fr: "Quatre candidats passent en entretien l'un après l'autre. Amira passe avant Bilel. Chaima passe après Bilel. Dorra passe avant Amira. Qui passe en troisième ?",
    },
    options: same(["Amira", "Bilel", "Chaima", "Dorra"]),
  },
];
