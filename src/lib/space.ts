import type { Locale } from "./i18n";
import type { ReportField } from "./orientation-space";

/** Copy for the client's orientation space, in both languages. */
export type SpaceCopy = {
  metaTitle: string;
  eyebrow: string;
  hello: (name: string) => string;
  lead: string;
  sessionH: string;
  sessionPending: string;
  join: string;
  testsH: string;
  testsLead: string;
  start: string;
  resume: string;
  results: string;
  closed: string;
  sources: string;
  reportH: string;
  reportWaiting: string;
  reportDate: (d: string) => string;
  print: string;
  sections: Record<ReportField, string>;
  privateNote: string;
  fileLink: string;
  invalidTitle: string;
  invalidBody: string;
  closedTitle: string;
  closedBody: string;
  noneTitle: string;
  noneBody: string;
  openFile: string;
  contact: string;
};

const en: SpaceCopy = {
  metaTitle: "Your orientation space",
  eyebrow: "Your orientation space",
  hello: (n) => `Hello ${n}.`,
  lead: "Everything for your orientation in one place: your session, your tests and, at the end, your report.",
  sessionH: "Your session",
  sessionPending: "We confirm your session and send the video link before it starts.",
  join: "Join the session",
  testsH: "Your tests",
  testsLead: "Take them as agreed with your psychologist. Your answers are saved as you go, and you can stop and come back.",
  start: "Start",
  resume: "Continue",
  results: "See my results",
  closed: "Opened by your psychologist",
  sources: "Scientific sources",
  reportH: "Your orientation report",
  reportWaiting: "Your psychologist writes it after your sessions: your real skills, the skills your target career requires, the gap, recommended directions and trainings, and your follow-up plan. It will appear here.",
  reportDate: (d) => `Written on ${d}`,
  print: "Save as PDF",
  sections: {
    summary: "Summary",
    realSkills: "Your real skills",
    requiredSkills: "Skills your target career requires",
    gap: "The gap to close",
    directions: "Recommended directions",
    trainings: "Recommended trainings",
    followUp: "Your follow-up plan",
  },
  privateNote: "This space is private. Keep your link to yourself: anyone who has it can open this page.",
  fileLink: "My file and payment",
  invalidTitle: "This link does not work.",
  invalidBody: "Check that you copied the whole link from our email. If it still fails, write to us and we will send it again.",
  closedTitle: "Your space is not open.",
  closedBody: "It opens once your orientation payment is confirmed. If you have paid, write to us with your reference.",
  noneTitle: "Open your orientation space",
  noneBody: "Use the private link we sent you by email once your payment was confirmed.",
  openFile: "Open my file",
  contact: "Write to us",
};

const fr: SpaceCopy = {
  metaTitle: "Votre espace orientation",
  eyebrow: "Votre espace orientation",
  hello: (n) => `Bonjour ${n}.`,
  lead: "Tout votre parcours d'orientation au même endroit : votre séance, vos tests et, à la fin, votre rapport.",
  sessionH: "Votre séance",
  sessionPending: "Nous confirmons votre séance et vous envoyons le lien de visio avant qu'elle commence.",
  join: "Rejoindre la séance",
  testsH: "Vos tests",
  testsLead: "Passez-les comme convenu avec votre psychologue. Vos réponses sont enregistrées au fur et à mesure : vous pouvez vous arrêter et reprendre.",
  start: "Commencer",
  resume: "Continuer",
  results: "Voir mes résultats",
  closed: "Ouvert par votre psychologue",
  sources: "Sources scientifiques",
  reportH: "Votre rapport d'orientation",
  reportWaiting: "Votre psychologue le rédige après vos séances : vos compétences réelles, les compétences requises par le métier visé, l'écart, les directions et formations recommandées, et votre plan de suivi. Il apparaîtra ici.",
  reportDate: (d) => `Rédigé le ${d}`,
  print: "Enregistrer en PDF",
  sections: {
    summary: "Synthèse",
    realSkills: "Vos compétences réelles",
    requiredSkills: "Compétences requises par le métier visé",
    gap: "L'écart à combler",
    directions: "Directions recommandées",
    trainings: "Formations recommandées",
    followUp: "Votre plan de suivi",
  },
  privateNote: "Cet espace est privé. Gardez votre lien pour vous : toute personne qui l'a peut ouvrir cette page.",
  fileLink: "Mon dossier et le paiement",
  invalidTitle: "Ce lien ne fonctionne pas.",
  invalidBody: "Vérifiez que vous avez copié le lien entier depuis notre e-mail. Si cela ne marche toujours pas, écrivez-nous et nous vous le renverrons.",
  closedTitle: "Votre espace n'est pas ouvert.",
  closedBody: "Il s'ouvre une fois le paiement de votre orientation confirmé. Si vous avez payé, écrivez-nous avec votre référence.",
  noneTitle: "Ouvrez votre espace orientation",
  noneBody: "Utilisez le lien privé que nous vous avons envoyé par e-mail une fois votre paiement confirmé.",
  openFile: "Ouvrir mon dossier",
  contact: "Nous écrire",
};

export function space(locale: Locale): SpaceCopy {
  return locale === "fr" ? fr : en;
}
