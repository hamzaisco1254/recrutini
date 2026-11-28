import "server-only";
import type { L } from "../types";

/**
 * Answer keys and worked explanations for the reasoning practice.
 *
 * Server-only: importing this file from a client component fails the build.
 * The browser receives an explanation only inside a finished report.
 *
 * `answer` is the zero-based index into the item's options.
 */
export const REASONING_KEY: Record<string, { answer: number; why: L }> = {
  num1: {
    answer: 2,
    why: { en: "Each number is double the one before: 24 × 2 = 48.", fr: "Chaque nombre est le double du précédent : 24 × 2 = 48." },
  },
  num2: {
    answer: 3,
    why: {
      en: "The gaps grow by 2 each time: +3, +5, +7, +9, then +11. 26 + 11 = 37.",
      fr: "Les écarts augmentent de 2 à chaque fois : +3, +5, +7, +9, puis +11. 26 + 11 = 37.",
    },
  },
  num3: {
    answer: 0,
    why: {
      en: "15% of 1,200 is 180. 1,200 − 180 = 1,020 dt.",
      fr: "15 % de 1 200 font 180. 1 200 − 180 = 1 020 dt.",
    },
  },
  num4: {
    answer: 2,
    why: {
      en: "4 technicians × 3 days = 12 technician-days for 12 units, so 1 unit per technician-day. 6 × 5 = 30 technician-days, so 30 units.",
      fr: "4 techniciens × 3 jours = 12 jours-technicien pour 12 unités, soit 1 unité par jour-technicien. 6 × 5 = 30 jours-technicien, donc 30 unités.",
    },
  },
  num5: {
    answer: 1,
    why: { en: "Each number is the one before divided by 3: 3 ÷ 3 = 1.", fr: "Chaque nombre est le précédent divisé par 3 : 3 ÷ 3 = 1." },
  },
  num6: {
    answer: 0,
    why: {
      en: "Start from 100. Up 20% gives 120. Down 20% of 120 is 24, leaving 96: 4% lower than the start.",
      fr: "Partons de 100. Une hausse de 20 % donne 120. Une baisse de 20 % de 120 retire 24 : il reste 96, soit 4 % de moins qu'au départ.",
    },
  },
  ver1: {
    answer: 1,
    why: {
      en: "A thermometer is the instrument that measures temperature; a scale is the instrument that measures weight.",
      fr: "Un thermomètre est l'instrument qui mesure la température ; une balance est l'instrument qui mesure le poids.",
    },
  },
  ver2: {
    answer: 2,
    why: {
      en: "Scarce means in short supply. Abundant means in plentiful supply.",
      fr: "Rare signifie qu'il y en a peu. Abondant signifie qu'il y en a beaucoup.",
    },
  },
  ver3: {
    answer: 2,
    why: {
      en: "Every intern in the team attended. Sami did not attend, so he cannot be one of them.",
      fr: "Tous les stagiaires de l'équipe ont suivi la formation. Sami ne l'a pas suivie, il ne peut donc pas en faire partie.",
    },
  },
  ver4: {
    answer: 3,
    why: {
      en: "At least some reports are late, and every late report is flagged, so at least some reports are flagged. Nothing says that only late reports are flagged.",
      fr: "Au moins certains rapports sont en retard, et tout rapport en retard est signalé : au moins certains rapports sont donc signalés. Rien ne dit que seuls les rapports en retard le sont.",
    },
  },
  ver5: {
    answer: 0,
    why: {
      en: "A petal is one of the parts that make up a flower; a page is one of the parts that make up a book.",
      fr: "Un pétale est l'une des parties qui composent une fleur ; une page est l'une des parties qui composent un livre.",
    },
  },
  ver6: {
    answer: 1,
    why: {
      en: "If the client could not travel before Wednesday, the client could not be on site on Tuesday. The sentence says nothing about cancelling, duration or where the client lives.",
      fr: "Si le client ne pouvait pas se déplacer avant mercredi, il ne pouvait pas être sur site mardi. La phrase ne dit rien d'une annulation, de la durée ni du lieu où vit le client.",
    },
  },
  log1: {
    answer: 0,
    why: { en: "Every second letter of the alphabet: A, C, E, G, I.", fr: "Une lettre sur deux dans l'alphabet : A, C, E, G, I." },
  },
  log2: {
    answer: 2,
    why: {
      en: "The gaps grow by 1 each time: +1, +2, +3, +4, then +5. 12 + 5 = 17.",
      fr: "Les écarts augmentent de 1 à chaque fois : +1, +2, +3, +4, puis +5. 12 + 5 = 17.",
    },
  },
  log3: {
    answer: 1,
    why: {
      en: "The first letter moves forward (A, B, C, D, E) while the second moves backward (Z, Y, X, W, V).",
      fr: "La première lettre avance (A, B, C, D, E) pendant que la seconde recule (Z, Y, X, W, V).",
    },
  },
  log4: {
    answer: 3,
    why: {
      en: "The number goes up by 1 and the letter skips one each time (A, C, E, G, I): 5I.",
      fr: "Le nombre augmente de 1 et la lettre saute une lettre à chaque fois (A, C, E, G, I) : 5I.",
    },
  },
  log5: {
    answer: 2,
    why: {
      en: "Each number doubles the one before, so 32 should follow 16. 30 breaks the rule.",
      fr: "Chaque nombre double le précédent : après 16 devrait venir 32. 30 ne respecte pas la règle.",
    },
  },
  log6: {
    answer: 1,
    why: {
      en: "Dorra is before Amira, Amira before Bilel, Bilel before Chaima. The order is Dorra, Amira, Bilel, Chaima, so Bilel is third.",
      fr: "Dorra passe avant Amira, Amira avant Bilel, Bilel avant Chaima. L'ordre est Dorra, Amira, Bilel, Chaima : Bilel passe en troisième.",
    },
  },
};
