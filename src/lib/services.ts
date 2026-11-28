import type { Locale } from "./i18n";

/**
 * Copy for the two service pages and for the menu, in both languages.
 *
 * Each service has a page of its own, reached from the menu, so a visitor
 * never has to scroll the home page to find the one they came for. The packs,
 * the booking FAQ and the comparison with AI stay in the site dictionary,
 * which the booking form and emails also read.
 */

export type ServicesCopy = {
  menu: {
    prepare: { k: string; title: string; who: string; price: string };
    orient: { k: string; title: string; who: string; price: string };
    reviews: string;
    track: string;
    assessments: string;
    assessmentsNote: string;
    home: string;
    servicesLabel: string;
    moreLabel: string;
    ask: string;
  };
  prepare: {
    metaTitle: string;
    metaDesc: string;
    k: string;
    title: string;
    em: string;
    sub: string;
    who: string;
    cta: string;
    secondary: string;
    facts: [string, string][];
    packsK: string;
    packsTitle: string;
    processK: string;
    processTitle: string;
    humanK: string;
    faqK: string;
    switchK: string;
    switchTitle: string;
    switchBody: string;
    switchCta: string;
  };
  orient: {
    metaTitle: string;
    metaDesc: string;
    k: string;
    title: string;
    em: string;
    sub: string;
    who: string;
    cta: string;
    stepsK: string;
    stepsTitle: string;
    steps: { n: string; title: string; body: string }[];
    toolsK: string;
    toolsTitle: string;
    toolsSub: string;
    toolsLocked: string;
    toolsMore: string;
    whoK: string;
    whoBody: string;
    honest: string;
    faqK: string;
    faqTitle: string;
    faq: { q: string; a: string }[];
    switchK: string;
    switchTitle: string;
    switchBody: string;
    switchCta: string;
    includes: string;
  };
};

const en: ServicesCopy = {
  menu: {
    prepare: { k: "01", title: "CV & interview", who: "With a recruiter", price: "From 20 dt" },
    orient: { k: "02", title: "Orientation", who: "With a work psychologist", price: "100 dt" },
    reviews: "Reviews",
    track: "My file",
    assessments: "Assessment Center",
    assessmentsNote: "For orientation clients",
    home: "Home",
    servicesLabel: "Services",
    moreLabel: "More",
    ask: "A question first?",
  },
  prepare: {
    metaTitle: "CV, LinkedIn and mock interview preparation",
    metaDesc:
      "Your CV and LinkedIn rewritten and a real mock interview, with a recruiter who has run 800+ interviews. Written report in 48h. From 20 dt, free for PFE students.",
    k: "01 · CV & interview preparation",
    title: "You know the job.",
    em: "Let's get you hired.",
    sub: "A recruiter rewrites your CV, runs your interview, and tells you exactly what to change.",
    who: "With a recruiter",
    cta: "See the packs",
    secondary: "Book now",
    facts: [
      ["20 dt", "CV & LinkedIn"],
      ["40 dt", "Mock interview"],
      ["50 dt", "Full pack"],
    ],
    packsK: "Packs",
    packsTitle: "Pick today's problem.",
    processK: "How it works",
    processTitle: "Book in five minutes.",
    humanK: "Why a human",
    faqK: "FAQ",
    switchK: "Not sure which job yet?",
    switchTitle: "Start with orientation.",
    switchBody: "A work psychologist helps you choose the direction before you prepare for it.",
    switchCta: "Discover orientation",
  },
  orient: {
    metaTitle: "Professional orientation with a work psychologist",
    metaDesc:
      "Not sure which direction to take? One session with a work psychologist, the Assessment Center, and complete follow-up. 100 dt.",
    k: "02 · Professional orientation",
    title: "Not sure which way to go?",
    em: "Find it with a psychologist.",
    sub: "One session, the Assessment Center, and follow-up until you act.",
    who: "With a work psychologist",
    cta: "Book orientation",
    stepsK: "How it works",
    stepsTitle: "Three steps.",
    steps: [
      { n: "01", title: "Book and pay", body: "Choose a slot. Your Assessment Center opens once payment is confirmed." },
      { n: "02", title: "Take the assessments", body: "Career interests, personality and reasoning practice. Online, at your pace, before the session." },
      { n: "03", title: "Meet the psychologist", body: "Read your results together, test them against your real options, and leave with next steps and follow-up." },
    ],
    toolsK: "Assessment Center",
    toolsTitle: "What you'll take.",
    toolsSub: "Chosen for their evidence and their licence. Each one says what it can and cannot tell you.",
    toolsLocked: "Included in orientation",
    toolsMore: "About this assessment",
    whoK: "Who you'll meet",
    whoBody: "A work psychologist who has also spent four years on the hiring side, so the direction you choose is tested against how employers actually decide.",
    honest: "The assessments describe interests and tendencies. They feed the conversation; they never decide for you, and they are never shared with an employer.",
    faqK: "FAQ",
    faqTitle: "Before you book.",
    faq: [
      {
        q: "Who is orientation for?",
        a: "Students choosing a field or a first job, and people thinking about a change of direction. If you already know the job you want, CV and interview preparation is the better fit.",
      },
      {
        q: "Can I take the assessments without booking?",
        a: "No. They are part of the service so that a psychologist reads the results with you. They open once your orientation booking is paid.",
      },
      {
        q: "What happens in the session?",
        a: "We go through your results, your studies, your experience and your constraints, and turn them into a short list of directions and concrete next steps.",
      },
      {
        q: "What does the follow-up include?",
        a: "Questions by email or WhatsApp after the session while you act on the plan, and a check-in on how it is going.",
      },
      {
        q: "Is this a psychological diagnosis?",
        a: "No. It is career guidance. Nothing in it is clinical, and nothing is used to select or reject you.",
      },
      {
        q: "How do I pay?",
        a: "By bank transfer, D17 or cash, after we confirm your slot. You get the details on your file page.",
      },
    ],
    switchK: "Already know the job you want?",
    switchTitle: "Prepare your application.",
    switchBody: "CV, LinkedIn and a real mock interview with a recruiter.",
    switchCta: "See CV & interview packs",
    includes: "Session · Assessment Center · Follow-up",
  },
};

const fr: ServicesCopy = {
  menu: {
    prepare: { k: "01", title: "CV & entretien", who: "Avec un recruteur", price: "Dès 20 dt" },
    orient: { k: "02", title: "Orientation", who: "Avec un psychologue du travail", price: "100 dt" },
    reviews: "Avis",
    track: "Mon dossier",
    assessments: "Centre d'évaluation",
    assessmentsNote: "Pour les clients orientation",
    home: "Accueil",
    servicesLabel: "Services",
    moreLabel: "Plus",
    ask: "Une question avant ?",
  },
  prepare: {
    metaTitle: "Préparation CV, LinkedIn et entretien blanc",
    metaDesc:
      "Votre CV et votre LinkedIn réécrits et un vrai entretien blanc, avec un recruteur qui a mené plus de 800 entretiens. Rapport écrit sous 48 h. Dès 20 dt, gratuit pour les étudiants en PFE.",
    k: "01 · Préparation CV & entretien",
    title: "Vous savez quel poste viser.",
    em: "Décrochons-le.",
    sub: "Un recruteur réécrit votre CV, mène votre entretien et vous dit exactement quoi changer.",
    who: "Avec un recruteur",
    cta: "Voir les formules",
    secondary: "Réserver",
    facts: [
      ["20 dt", "CV & LinkedIn"],
      ["40 dt", "Entretien blanc"],
      ["50 dt", "Pack complet"],
    ],
    packsK: "Formules",
    packsTitle: "Choisissez le problème du jour.",
    processK: "Comment ça marche",
    processTitle: "Réservez en cinq minutes.",
    humanK: "Pourquoi un humain",
    faqK: "FAQ",
    switchK: "Vous hésitez encore sur le poste ?",
    switchTitle: "Commencez par l'orientation.",
    switchBody: "Un psychologue du travail vous aide à choisir la direction avant de vous y préparer.",
    switchCta: "Découvrir l'orientation",
  },
  orient: {
    metaTitle: "Orientation professionnelle avec un psychologue du travail",
    metaDesc:
      "Vous hésitez sur la direction à prendre ? Une séance avec un psychologue du travail, le centre d'évaluation et un suivi complet. 100 dt.",
    k: "02 · Orientation professionnelle",
    title: "Vous hésitez sur votre voie ?",
    em: "Trouvez-la avec un psychologue.",
    sub: "Une séance, le centre d'évaluation, et un suivi jusqu'au passage à l'action.",
    who: "Avec un psychologue du travail",
    cta: "Réserver l'orientation",
    stepsK: "Comment ça marche",
    stepsTitle: "Trois étapes.",
    steps: [
      { n: "01", title: "Réservez et payez", body: "Choisissez un créneau. Votre centre d'évaluation s'ouvre dès que le paiement est confirmé." },
      { n: "02", title: "Passez les évaluations", body: "Intérêts professionnels, personnalité et entraînement au raisonnement. En ligne, à votre rythme, avant la séance." },
      { n: "03", title: "Rencontrez le psychologue", body: "Lisez vos résultats ensemble, confrontez-les à vos options réelles, et repartez avec des étapes claires et un suivi." },
    ],
    toolsK: "Centre d'évaluation",
    toolsTitle: "Ce que vous passerez.",
    toolsSub: "Choisies pour leurs preuves et leur licence. Chacune dit ce qu'elle peut et ne peut pas vous dire.",
    toolsLocked: "Inclus dans l'orientation",
    toolsMore: "À propos de cette évaluation",
    whoK: "Votre interlocuteur",
    whoBody: "Un psychologue du travail qui a aussi passé quatre ans côté recrutement : la direction que vous choisissez est confrontée à la façon dont les employeurs décident vraiment.",
    honest: "Les évaluations décrivent des intérêts et des tendances. Elles nourrissent l'échange ; elles ne décident jamais à votre place et ne sont jamais transmises à un employeur.",
    faqK: "FAQ",
    faqTitle: "Avant de réserver.",
    faq: [
      {
        q: "À qui s'adresse l'orientation ?",
        a: "Aux étudiants qui choisissent une filière ou un premier emploi, et aux personnes qui envisagent une réorientation. Si vous savez déjà quel poste viser, la préparation CV et entretien vous conviendra mieux.",
      },
      {
        q: "Puis-je passer les évaluations sans réserver ?",
        a: "Non. Elles font partie du service, pour qu'un psychologue lise les résultats avec vous. Elles s'ouvrent dès que votre réservation d'orientation est payée.",
      },
      {
        q: "Que se passe-t-il pendant la séance ?",
        a: "Nous reprenons vos résultats, vos études, votre expérience et vos contraintes, pour en tirer une courte liste de directions et des étapes concrètes.",
      },
      {
        q: "Que comprend le suivi ?",
        a: "Vos questions par e-mail ou WhatsApp après la séance, pendant que vous mettez le plan en œuvre, et un point sur votre avancée.",
      },
      {
        q: "Est-ce un diagnostic psychologique ?",
        a: "Non. C'est de l'orientation professionnelle. Rien n'y est clinique, et rien ne sert à vous sélectionner ou à vous écarter.",
      },
      {
        q: "Comment payer ?",
        a: "Par virement, D17 ou en espèces, une fois votre créneau confirmé. Les coordonnées figurent sur la page de votre dossier.",
      },
    ],
    switchK: "Vous savez déjà quel poste viser ?",
    switchTitle: "Préparez votre candidature.",
    switchBody: "CV, LinkedIn et un vrai entretien blanc avec un recruteur.",
    switchCta: "Voir les formules CV & entretien",
    includes: "Séance · Centre d'évaluation · Suivi",
  },
};

export function services(locale: Locale): ServicesCopy {
  return locale === "fr" ? fr : en;
}
