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
    toolsSources: string;
  };
  form: {
    metaTitle: string;
    eyebrow: string;
    h1: string;
    lead: string;
    aboutH: string;
    situation: string;
    situations: { key: string; label: string }[];
    studies: string;
    studiesPh: string;
    experience: string;
    experiencePh: string;
    target: string;
    targetPh: string;
    goal: string;
    goalPh: string;
    constraints: string;
    constraintsPh: string;
    cv: string;
    cvPh: string;
    slotH: string;
    slotLead: string;
    detailsH: string;
    testsH: string;
    testsLead: string;
    submit: string;
    summary: string;
    note: string;
    pickSituation: string;
    other: string;
    otherLink: string;
  };
};

const en: ServicesCopy = {
  menu: {
    prepare: { k: "01", title: "CV & interview", who: "With a recruiter", price: "" },
    orient: { k: "02", title: "Orientation", who: "With a work psychologist", price: "" },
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
    packsTitle: "Choose the support that fits your next step.",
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
    sub: "Together we study your real skills against the skills your target career requires, then propose trainings and stay with you as you move.",
    who: "With a work psychologist",
    cta: "Book orientation",
    stepsK: "How it works",
    stepsTitle: "Four steps, together.",
    steps: [
      { n: "01", title: "Tell us about you", body: "Book with the orientation form: your studies, your experience, the careers you are considering." },
      { n: "02", title: "Tests with your psychologist", body: "After payment, your psychologist opens the psychotechnical tests and you take them together." },
      { n: "03", title: "Real skills, required skills", body: "Together we study the skills you really have and the skills the career you want requires, and measure the gap." },
      { n: "04", title: "Trainings and continuous follow-up", body: "Training proposals to close the gap, and continuous follow-up while you move forward." },
    ],
    toolsK: "Psychotechnical tests",
    toolsTitle: "The tests you will take.",
    toolsSub: "Chosen for their scientific evidence. You take them with your psychologist, after payment; here are their names and their sources.",
    toolsLocked: "Opened by your psychologist",
    toolsMore: "About this assessment",
    whoK: "Who you'll meet",
    whoBody: "A work psychologist who has also spent four years on the hiring side, so the direction you choose is tested against how employers actually decide.",
    honest: "The tests describe interests and tendencies. They feed the work we do together; they never decide for you, and they are never shared with an employer.",
    faqK: "FAQ",
    faqTitle: "Before you book.",
    faq: [
      {
        q: "Who is orientation for?",
        a: "Students choosing a field or a first job, and people thinking about a change of direction. If you already know the job you want, CV and interview preparation is the better fit.",
      },
      {
        q: "Can I take the tests without booking?",
        a: "No. You take them with your psychologist, as part of orientation. Your psychologist opens them for you after payment. Before that, you can see their names and scientific sources.",
      },
      {
        q: "What happens in the session?",
        a: "Together we study the skills you really have and the skills the career you want requires. We use your tests, your studies and your experience, and turn the gap into a short list of directions and trainings.",
      },
      {
        q: "What does the follow-up include?",
        a: "Training proposals matched to your gap, and continuous follow-up by email or WhatsApp while you act on the plan.",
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
    includes: "Sessions · Tests · Skills study · Follow-up",
    toolsSources: "Scientific sources",
  },
  form: {
    metaTitle: "Book your orientation",
    eyebrow: "Professional orientation",
    h1: "Book your orientation",
    lead: "Tell us where you stand and where you would like to go. Your psychologist reads it before you meet.",
    aboutH: "1. About you",
    situation: "Where are you today?",
    situations: [
      { key: "STUDENT", label: "Student" },
      { key: "GRADUATE", label: "Recent graduate" },
      { key: "EMPLOYED", label: "Employed, thinking of a change" },
      { key: "SEEKING", label: "Looking for work" },
      { key: "OTHER", label: "Other" },
    ],
    studies: "Your studies",
    studiesPh: "Field and level, e.g. Master's in finance",
    experience: "Your experience",
    experiencePh: "Current or last job, internships, years",
    target: "Careers you are considering",
    targetPh: "Even vague ideas help",
    goal: "What would you like from orientation?",
    goalPh: "The question you want answered",
    constraints: "Constraints to keep in mind",
    constraintsPh: "City, languages, timing, budget for training (optional)",
    cv: "Your CV (link, optional)",
    cvPh: "Google Drive, Dropbox…",
    slotH: "2. Your first session",
    slotLead: "Pick a slot for your first session with the psychologist, by video.",
    detailsH: "3. Your details",
    testsH: "The tests you will take with your psychologist",
    testsLead: "Your psychologist opens them for you after payment, and you take them together. Here are their names and scientific sources.",
    submit: "Request my orientation",
    summary: "Professional orientation · 100 dt",
    note: "No payment now. You get the bank details once your slot is confirmed.",
    pickSituation: "Tell us where you are today.",
    other: "Looking for CV or interview preparation instead?",
    otherLink: "Go to the preparation booking",
  },
};

const fr: ServicesCopy = {
  menu: {
    prepare: { k: "01", title: "CV & entretien", who: "Avec un recruteur", price: "" },
    orient: { k: "02", title: "Orientation", who: "Avec un psychologue du travail", price: "" },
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
    packsTitle: "Choisissez l'accompagnement adapté à votre prochaine étape.",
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
    sub: "Ensemble, nous étudions vos compétences réelles et les compétences nécessaires au métier que vous visez, puis nous vous proposons des formations et un suivi continu.",
    who: "Avec un psychologue du travail",
    cta: "Réserver l'orientation",
    stepsK: "Comment ça marche",
    stepsTitle: "Quatre étapes, ensemble.",
    steps: [
      { n: "01", title: "Parlez-nous de vous", body: "Réservez avec le formulaire d'orientation : vos études, votre expérience, les métiers que vous envisagez." },
      { n: "02", title: "Les tests avec votre psychologue", body: "Après paiement, votre psychologue ouvre les tests psychotechniques et vous les passez ensemble." },
      { n: "03", title: "Compétences réelles, compétences nécessaires", body: "Ensemble, nous faisons l'étude de vos compétences réelles et des compétences nécessaires à la carrière que vous souhaitez, et nous mesurons l'écart." },
      { n: "04", title: "Formations et suivi continu", body: "Des propositions de formations pour combler l'écart, et un suivi continu pendant que vous avancez." },
    ],
    toolsK: "Tests psychotechniques",
    toolsTitle: "Les tests que vous passerez.",
    toolsSub: "Choisis pour leurs preuves scientifiques. Vous les passez avec votre psychologue, après paiement ; voici leurs noms et leurs sources.",
    toolsLocked: "Ouvert par votre psychologue",
    toolsMore: "À propos de cette évaluation",
    whoK: "Votre interlocuteur",
    whoBody: "Un psychologue du travail qui a aussi passé quatre ans côté recrutement : la direction que vous choisissez est confrontée à la façon dont les employeurs décident vraiment.",
    honest: "Les tests décrivent des intérêts et des tendances. Ils nourrissent le travail que nous faisons ensemble ; ils ne décident jamais à votre place et ne sont jamais transmis à un employeur.",
    faqK: "FAQ",
    faqTitle: "Avant de réserver.",
    faq: [
      {
        q: "À qui s'adresse l'orientation ?",
        a: "Aux étudiants qui choisissent une filière ou un premier emploi, et aux personnes qui envisagent une réorientation. Si vous savez déjà quel poste viser, la préparation CV et entretien vous conviendra mieux.",
      },
      {
        q: "Puis-je passer les tests sans réserver ?",
        a: "Non. Vous les passez avec votre psychologue, dans le cadre de l'orientation. Votre psychologue les ouvre pour vous après paiement. Avant cela, vous voyez leurs noms et leurs sources scientifiques.",
      },
      {
        q: "Que se passe-t-il pendant la séance ?",
        a: "Ensemble, nous faisons l'étude de vos compétences réelles et des compétences nécessaires au métier que vous souhaitez, à partir de vos tests, de vos études et de votre expérience, pour en tirer des directions et des formations.",
      },
      {
        q: "Que comprend le suivi ?",
        a: "Des propositions de formations adaptées à votre écart de compétences, et un suivi continu par e-mail ou WhatsApp pendant que vous mettez le plan en œuvre.",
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
    includes: "Séances · Tests · Étude des compétences · Suivi",
    toolsSources: "Sources scientifiques",
  },
  form: {
    metaTitle: "Réserver mon orientation",
    eyebrow: "Orientation professionnelle",
    h1: "Réserver mon orientation",
    lead: "Dites-nous où vous en êtes et où vous aimeriez aller. Votre psychologue le lit avant votre rencontre.",
    aboutH: "1. Vous",
    situation: "Où en êtes-vous aujourd'hui ?",
    situations: [
      { key: "STUDENT", label: "Étudiant" },
      { key: "GRADUATE", label: "Jeune diplômé" },
      { key: "EMPLOYED", label: "En poste, j'envisage un changement" },
      { key: "SEEKING", label: "En recherche d'emploi" },
      { key: "OTHER", label: "Autre" },
    ],
    studies: "Vos études",
    studiesPh: "Domaine et niveau, ex. Master en finance",
    experience: "Votre expérience",
    experiencePh: "Poste actuel ou dernier poste, stages, années",
    target: "Les métiers que vous envisagez",
    targetPh: "Même des idées vagues nous aident",
    goal: "Qu'attendez-vous de l'orientation ?",
    goalPh: "La question à laquelle vous voulez une réponse",
    constraints: "Contraintes à prendre en compte",
    constraintsPh: "Ville, langues, calendrier, budget formation (facultatif)",
    cv: "Votre CV (lien, facultatif)",
    cvPh: "Google Drive, Dropbox…",
    slotH: "2. Votre première séance",
    slotLead: "Choisissez un créneau pour votre première séance avec le psychologue, en visio.",
    detailsH: "3. Vos coordonnées",
    testsH: "Les tests que vous passerez avec votre psychologue",
    testsLead: "Votre psychologue les ouvre pour vous après paiement, et vous les passez ensemble. Voici leurs noms et leurs sources scientifiques.",
    submit: "Demander mon orientation",
    summary: "Orientation professionnelle · 100 dt",
    note: "Rien à payer maintenant. Vous recevez les coordonnées bancaires une fois votre créneau confirmé.",
    pickSituation: "Dites-nous où vous en êtes aujourd'hui.",
    other: "Vous cherchez plutôt une préparation CV ou entretien ?",
    otherLink: "Aller à la réservation préparation",
  },
};

export function services(locale: Locale): ServicesCopy {
  return locale === "fr" ? fr : en;
}
