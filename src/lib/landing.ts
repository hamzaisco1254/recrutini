import type { Locale } from "./i18n";

/**
 * Copy for the landing page, in both languages.
 *
 * The page is built around two services, and says each thing once. Anything
 * longer than a line or two belongs behind a link or in the FAQ, not here.
 * Every figure is one the site can stand behind: the founder's own record
 * (lib/brand.ts) and what the packs actually deliver.
 */

export type Counter = { to: number; suffix?: string; label: string; sub?: string };

export type LandingCopy = {
  hero: {
    metaLeft: string;
    metaRight: string;
    /** The two lines of the headline. Each belongs to one service. */
    lineOrient: string;
    linePrepare: string;
    sub: string;
    ctaPrepare: string;
    ctaOrient: string;
    note: string;
    figures: { path: string; compass: string; page: string };
    fig: string;
  };
  counters: Counter[];
  paths: {
    kicker: string;
    title: string;
    prepare: { k: string; title: string; who: string; body: string; chips: string[]; from: string; cta: string };
    orient: { k: string; title: string; who: string; body: string; chips: string[]; price: string; cta: string; more: string };
  };
  prepare: { k: string; title: string; sub: string; sample: string };
  orient: {
    k: string;
    title: string;
    sub: string;
    steps: { n: string; title: string; body: string }[];
    priceLabel: string;
    includes: string;
    cta: string;
    explore: string;
    honest: string;
  };
  process: { k: string; title: string };
  human: { k: string };
  founder: { k: string; abroad: string };
  faq: { k: string };
  contact: { k: string };
};

const en: LandingCopy = {
  hero: {
    metaLeft: "Recrutini · HR services",
    metaRight: "Tunis · EN / FR / AR",
    lineOrient: "Know your direction.",
    linePrepare: "Land the job",
    sub: "Career orientation with a work psychologist. CV and interview preparation with a recruiter.",
    ctaPrepare: "Prepare my application",
    ctaOrient: "Find my direction",
    note: "From 20 dt · Free for PFE students · Same-day reply",
    figures: { path: "The way up", compass: "Your direction", page: "Your file" },
    fig: "Fig.",
  },
  counters: [
    { to: 800, suffix: "+", label: "interviews run", sub: "from the hiring side" },
    { to: 4, label: "years hiring", sub: "and deciding who moves forward" },
    { to: 5, label: "markets", sub: "Tunisia · MENA · Germany · Spain · France" },
    { to: 48, suffix: "h", label: "to your report", sub: "written, after every mock interview" },
  ],
  paths: {
    kicker: "Two services",
    title: "Where are you today?",
    prepare: {
      k: "01 · Prepare",
      title: "CV & interview preparation",
      who: "With a recruiter",
      body: "You know the job you want. We get your CV read and your interview ready.",
      chips: ["CV & LinkedIn", "Mock interview", "Full pack"],
      from: "From 20 dt",
      cta: "See the packs",
    },
    orient: {
      k: "02 · Orient",
      title: "Professional orientation",
      who: "With a work psychologist",
      body: "You are not sure which way to go. We find it with you, and stay until you move.",
      chips: ["One-to-one session", "Assessment Center", "Complete follow-up"],
      price: "100 dt",
      cta: "Book orientation",
      more: "How it works",
    },
  },
  prepare: {
    k: "01 · Prepare",
    title: "Three packs. Pick today's problem.",
    sub: "Sessions in English, French or Arabic.",
    sample: "See a sample report",
  },
  orient: {
    k: "02 · Orient",
    title: "Not sure which way to go? Start here.",
    sub: "One session, the Assessment Center, and follow-up until you act.",
    steps: [
      { n: "01", title: "Take the assessments", body: "Career interests, personality and reasoning practice. Online, at your pace." },
      { n: "02", title: "Meet the psychologist", body: "One session to read your results together and test them against your real options." },
      { n: "03", title: "Leave with next steps", body: "Clear actions to take, and follow-up while you take them." },
    ],
    priceLabel: "100 dt",
    includes: "Session · Assessment Center · Follow-up",
    cta: "Book orientation",
    explore: "Explore the Assessment Center",
    honest: "The assessments describe interests and tendencies. They feed the conversation; they do not decide for you.",
  },
  process: { k: "How it works", title: "Book in five minutes." },
  human: { k: "Why a human" },
  founder: { k: "Who you work with", abroad: "Applying abroad? Your file is built for the market you target." },
  faq: { k: "FAQ" },
  contact: { k: "Contact" },
};

const fr: LandingCopy = {
  hero: {
    metaLeft: "Recrutini · Services RH",
    metaRight: "Tunis · EN / FR / AR",
    lineOrient: "Trouvez votre voie.",
    linePrepare: "Décrochez le poste",
    sub: "L'orientation professionnelle avec un psychologue du travail. La préparation du CV et de l'entretien avec un recruteur.",
    ctaPrepare: "Préparer ma candidature",
    ctaOrient: "Trouver ma voie",
    note: "À partir de 20 dt · Gratuit pour les étudiants en PFE · Réponse le jour même",
    figures: { path: "La progression", compass: "Votre direction", page: "Votre dossier" },
    fig: "Fig.",
  },
  counters: [
    { to: 800, suffix: "+", label: "entretiens menés", sub: "côté recruteur" },
    { to: 4, label: "ans de recrutement", sub: "à décider qui passe à l'étape suivante" },
    { to: 5, label: "marchés", sub: "Tunisie · MENA · Allemagne · Espagne · France" },
    { to: 48, suffix: "h", label: "pour votre rapport", sub: "écrit, après chaque entretien blanc" },
  ],
  paths: {
    kicker: "Deux services",
    title: "Où en êtes-vous aujourd'hui ?",
    prepare: {
      k: "01 · Préparer",
      title: "Préparation CV & entretien",
      who: "Avec un recruteur",
      body: "Vous savez quel poste vous visez. Nous faisons lire votre CV et préparons votre entretien.",
      chips: ["CV & LinkedIn", "Entretien blanc", "Pack complet"],
      from: "À partir de 20 dt",
      cta: "Voir les formules",
    },
    orient: {
      k: "02 · Orienter",
      title: "Orientation professionnelle",
      who: "Avec un psychologue du travail",
      body: "Vous hésitez sur la direction à prendre. Nous la trouvons avec vous, et restons jusqu'à ce que vous avanciez.",
      chips: ["Séance individuelle", "Centre d'évaluation", "Suivi complet"],
      price: "100 dt",
      cta: "Réserver l'orientation",
      more: "Comment ça marche",
    },
  },
  prepare: {
    k: "01 · Préparer",
    title: "Trois formules. Choisissez le problème du jour.",
    sub: "Séances en français, en anglais ou en arabe.",
    sample: "Voir un exemple de rapport",
  },
  orient: {
    k: "02 · Orienter",
    title: "Vous hésitez sur votre voie ? Commencez ici.",
    sub: "Une séance, le centre d'évaluation, et un suivi jusqu'au passage à l'action.",
    steps: [
      { n: "01", title: "Passez les évaluations", body: "Intérêts professionnels, personnalité et entraînement au raisonnement. En ligne, à votre rythme." },
      { n: "02", title: "Rencontrez le psychologue", body: "Une séance pour lire vos résultats ensemble et les confronter à vos options réelles." },
      { n: "03", title: "Repartez avec des étapes", body: "Des actions claires à mener, et un suivi pendant que vous les menez." },
    ],
    priceLabel: "100 dt",
    includes: "Séance · Centre d'évaluation · Suivi",
    cta: "Réserver l'orientation",
    explore: "Découvrir le centre d'évaluation",
    honest: "Les évaluations décrivent des intérêts et des tendances. Elles nourrissent l'échange ; elles ne décident pas à votre place.",
  },
  process: { k: "Comment ça marche", title: "Réservez en cinq minutes." },
  human: { k: "Pourquoi un humain" },
  founder: { k: "Votre interlocuteur", abroad: "Vous postulez à l'étranger ? Votre dossier est construit pour le marché visé." },
  faq: { k: "FAQ" },
  contact: { k: "Contact" },
};

export function landing(locale: Locale): LandingCopy {
  return locale === "fr" ? fr : en;
}
