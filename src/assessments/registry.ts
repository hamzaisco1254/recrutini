import type { Locale } from "@/lib/i18n";
import type { CategoryId, InstrumentId, InstrumentMeta, L, ValidationStatus } from "./types";
import { ONET_ATTRIBUTION } from "./onet-ip/content";

/**
 * Every instrument the Assessment Center offers, and what we are entitled to
 * say about it. This file is public metadata only: no items, no keys.
 *
 * Rules for adding an entry:
 *  - `validation` is "validated" only for a published instrument, administered
 *    as documented, in a language whose version has its own evidence;
 *  - a translation without its own evidence is "adapted";
 *  - anything written by Recrutini is "experimental" until it has been piloted
 *    and its reliability and validity estimated;
 *  - every number quoted in `references` or `limitations` must come from a
 *    source that was actually read. No coefficient is ever filled in from
 *    memory.
 */

export const CATEGORIES: {
  id: CategoryId;
  title: L;
  lead: L;
}[] = [
  {
    id: "career",
    title: { en: "Career orientation", fr: "Orientation professionnelle" },
    lead: {
      en: "Vocational interests: the kinds of work activity you are drawn to, and the occupations where they are common.",
      fr: "Les intérêts professionnels : les types d'activités qui vous attirent, et les métiers où on les retrouve.",
    },
  },
  {
    id: "personality",
    title: { en: "Personality", fr: "Personnalité" },
    lead: {
      en: "Five broad dimensions and thirty facets, described as tendencies. No types, no labels.",
      fr: "Cinq grandes dimensions et trente facettes, décrites comme des tendances. Ni types, ni étiquettes.",
    },
  },
  {
    id: "cognitive",
    title: { en: "Cognitive skills", fr: "Aptitudes cognitives" },
    lead: {
      en: "Practice with the kinds of reasoning questions used in recruitment. Practice only: these exercises are not a validated test.",
      fr: "Un entraînement aux questions de raisonnement utilisées en recrutement. Entraînement uniquement : ces exercices ne sont pas un test validé.",
    },
  },
  {
    id: "situations",
    title: { en: "Professional situations", fr: "Situations professionnelles" },
    lead: {
      en: "Situational judgment: how you would handle realistic workplace scenarios.",
      fr: "Le jugement situationnel : comment vous géreriez des situations de travail réalistes.",
    },
  },
];

/** Shown in place of a card for a category that has no released instrument. */
export const SITUATIONS_PENDING: L<{ title: string; body: string; steps: string[] }> = {
  en: {
    title: "In development. Not available yet.",
    body: "A situational judgment test is only worth taking once its scenarios and its scoring key have been checked. Ours has not been, so it is not offered. Before release it will go through:",
    steps: [
      "a written competency framework",
      "scenarios reviewed by recruiters and managers working in Tunisia",
      "a scoring key agreed by a panel of experts",
      "a pilot with candidates, then reliability and fairness checks",
    ],
  },
  fr: {
    title: "En cours de développement. Pas encore disponible.",
    body: "Un test de jugement situationnel ne vaut la peine d'être passé qu'une fois ses scénarios et sa grille de correction vérifiés. Le nôtre ne l'est pas encore : il n'est donc pas proposé. Avant sa mise en ligne, il passera par :",
    steps: [
      "un référentiel de compétences écrit",
      "des scénarios relus par des recruteurs et des managers exerçant en Tunisie",
      "une grille de correction validée par un panel d'experts",
      "un pilote auprès de candidats, puis des contrôles de fidélité et d'équité",
    ],
  },
};

const ONET_INSTRUCTIONS = [
  "You will see 60 work activities, one at a time, in English.",
  "For each one, say how much you would like to do it.",
  "Do not think about how much education or training is needed, or how much money you will make. Think only about whether you would like the activity.",
  "There are no right or wrong answers, and there is no time limit.",
];

const ONET: InstrumentMeta = {
  id: "onet-ip-sf",
  slug: "career-interests",
  version: "ipsf-60-web5+recrutini.1",
  category: "career",
  itemCount: 60,
  minutes: "10",
  developer: "U.S. Department of Labor, Employment and Training Administration; National Center for O*NET Development",
  officialName: "O*NET® Interest Profiler Short Form",
  // English only. A translation is "Adapted Material" under the O*NET Tools
  // Developer License, and section 3(b) requires a validation study before it
  // is introduced. None exists for French or Arabic, so none is offered.
  languages: ["en"],
  validation: { en: "validated" },
  validationNote: {
    en: "The published English instrument: its 60 official items in their official order, with the five-point response format and the scoring described in its manual. Its reliability and validity evidence comes from adults in the United States. It has not been validated on Tunisian candidates.",
    fr: "Cet inventaire est proposé en anglais uniquement, dans sa version d'origine : ses 60 items officiels, dans l'ordre officiel, avec le format de réponse en cinq points et la cotation décrits dans son manuel. Il n'en existe pas de version française validée, et sa licence impose une étude de validation avant de diffuser une traduction : nous n'en proposons donc pas. Les explications et votre rapport sont en français. Les preuves de fidélité et de validité de l'instrument proviennent d'adultes américains ; il n'a pas été validé auprès de candidats tunisiens. Si vous ne lisez pas l'anglais avec aisance, vos résultats seront moins fiables.",
  },
  title: { en: "Career interests", fr: "Intérêts professionnels" },
  summary: {
    en: "Sixty work activities. You say how much you would like doing each one, and get your profile across six interest areas with occupations to explore.",
    fr: "Soixante activités professionnelles, présentées en anglais. Vous indiquez à quel point vous aimeriez faire chacune, et vous obtenez en français votre profil sur six domaines d'intérêt, avec des métiers à explorer.",
  },
  measures: {
    en: [
      "Vocational interests across the six areas of Holland's RIASEC model: Realistic, Investigative, Artistic, Social, Enterprising, Conventional.",
      "It measures what you would like doing. It does not measure what you are able to do.",
    ],
    fr: [
      "Les intérêts professionnels sur les six domaines du modèle RIASEC de Holland : Réaliste, Investigateur, Artistique, Social, Entreprenant, Conventionnel.",
      "Il mesure ce que vous aimeriez faire. Il ne mesure pas ce que vous êtes capable de faire.",
    ],
  },
  useful: {
    en: [
      "To put words on the kinds of work that attract you, before choosing a field of study, a first job or a change of direction.",
      "To widen your search: each interest area points to occupations you may not have considered.",
    ],
    fr: [
      "Pour mettre des mots sur les types de travail qui vous attirent, avant de choisir une filière, un premier emploi ou une réorientation.",
      "Pour élargir votre recherche : chaque domaine d'intérêt renvoie à des métiers auxquels vous n'aviez peut-être pas pensé.",
    ],
  },
  population: {
    en: "Adults aged 18 or older who read English comfortably. The items were written for an eighth-grade reading level in U.S. English. The instrument's manual advises caution only with children aged 14 or below; the limit of 18 is Recrutini's own, because Tunisian law sets extra conditions for collecting data from minors.",
    fr: "Adultes de 18 ans ou plus, à l'aise en lecture de l'anglais. Les items sont rédigés pour un niveau de lecture de fin de collège, en anglais américain. Le manuel de l'instrument ne recommande la prudence qu'avec les enfants de 14 ans ou moins ; la limite de 18 ans est celle de Recrutini, car la loi tunisienne encadre plus strictement la collecte de données auprès de mineurs.",
  },
  limitations: {
    en: [
      "An interest profile does not determine your ideal career. Interests are one factor among many: skills, values, opportunities and constraints matter as much.",
      "Scores are raw sums of your own answers. They are not compared with other people, and no Tunisian norms exist.",
      "The published reliability of these 60 items (internal consistency .78 to .87, test-retest .78 to .86) was estimated on U.S. adults who had answered the earlier 180-item form with three response options (Rounds et al., 2010). With the five-point format used here, the manual reports internal consistency of .84 to .90 for 575 U.S. adults recruited online (Rounds, Hoff & Lewis, 2021).",
      "The six-area model does not fit equally well in every country (Rounds & Tracey, 1996). No study has tested it, or this instrument, on Tunisian candidates.",
      "Several activities reflect the U.S. world of work. Occupation examples come from the U.S. O*NET database and are a starting point, not a map of the Tunisian job market.",
      "It is not designed to select, rank or reject candidates, and Recrutini never uses it that way.",
    ],
    fr: [
      "Un profil d'intérêts ne détermine pas votre métier idéal. Les intérêts sont un facteur parmi d'autres : les compétences, les valeurs, les opportunités et les contraintes comptent tout autant.",
      "Les scores sont la somme brute de vos propres réponses. Ils ne sont pas comparés à ceux d'autres personnes, et il n'existe pas de normes tunisiennes.",
      "Les items sont en anglais. Si une activité n'est pas comprise, la réponse ne dit rien de vos intérêts : en cas de doute sur plusieurs items, lisez vos résultats avec prudence.",
      "La fidélité publiée de ces 60 items (cohérence interne de 0,78 à 0,87, test-retest de 0,78 à 0,86) a été estimée sur des adultes américains ayant répondu à l'ancienne forme de 180 items, à trois options de réponse (Rounds et al., 2010). Avec le format en cinq points utilisé ici, le manuel rapporte une cohérence interne de 0,84 à 0,90 pour 575 adultes américains recrutés en ligne (Rounds, Hoff & Lewis, 2021).",
      "Le modèle en six domaines ne s'ajuste pas aussi bien dans tous les pays (Rounds & Tracey, 1996). Aucune étude ne l'a vérifié, ni cet instrument, auprès de candidats tunisiens.",
      "Plusieurs activités reflètent le monde du travail américain. Les exemples de métiers viennent de la base de données américaine O*NET : c'est un point de départ, pas une carte du marché de l'emploi tunisien.",
      "Il n'est pas conçu pour sélectionner, classer ou écarter des candidats, et Recrutini ne l'utilise jamais ainsi.",
    ],
  },
  licence: {
    en: "The instrument is used under the O*NET Tools Developer License, as a software integration of its unmodified items. Interest descriptions and occupations come from the O*NET 31.0 Database, used under the Creative Commons Attribution 4.0 licence. Both require the notice printed at the bottom of this page.",
    fr: "L'instrument est utilisé sous la licence O*NET Tools Developer License, par intégration logicielle de ses items non modifiés. Les descriptions des domaines et les métiers proviennent de la base de données O*NET 31.0, utilisée sous licence Creative Commons Attribution 4.0. Les deux imposent la mention imprimée en bas de cette page.",
  },
  attribution: ONET_ATTRIBUTION,
  modifications: {
    en: [
      "Recrutini presents the 60 Short Form activities one per screen, unmodified and in their official order, with the five-point response format and the 0 to 40 scoring described in the O*NET Interest Profiler Manual (2021).",
      "The report is Recrutini's own. It shows your raw scores and your three highest areas. It does not reproduce the O*NET score report, it does not ask you to choose a Job Zone, and it does not rank occupations by how closely they fit your profile.",
      "The descriptions of the six interest areas and the example occupations come from the O*NET 31.0 Database. Recrutini selected the occupations shown, grouped them by Job Zone and, on French pages, translated them. The exploration questions were written by Recrutini.",
      "Recrutini has modified all of, a portion of, or the purpose of the O*NET® Career Exploration Tools. The U.S. Department of Labor, Employment and Training Administration (USDOL/ETA) has not approved, endorsed, or tested these modifications. As such, USDOL/ETA will not be liable to any third party or end-user for any damages arising out of or from the use or misuse of the modified O*NET Career Exploration Tools or any products incorporating or containing the modified O*NET Career Exploration Tools.",
    ],
    fr: [
      "Recrutini présente les 60 activités de la forme courte une par écran, sans modification et dans leur ordre officiel, avec le format de réponse en cinq points et la cotation de 0 à 40 décrits dans le manuel de l'O*NET Interest Profiler (2021).",
      "Le rapport est celui de Recrutini. Il présente vos scores bruts et vos trois domaines les plus élevés. Il ne reproduit pas le rapport de résultats O*NET, ne vous demande pas de choisir une « Job Zone » et ne classe pas les métiers selon leur proximité avec votre profil.",
      "Les descriptions des six domaines d'intérêt et les exemples de métiers proviennent de la base de données O*NET 31.0. Recrutini a sélectionné les métiers présentés, les a regroupés par niveau de préparation et les a traduits en français. Les questions d'exploration ont été rédigées par Recrutini.",
      "Recrutini a modifié tout ou partie des O*NET® Career Exploration Tools, ou leur finalité. Le U.S. Department of Labor, Employment and Training Administration (USDOL/ETA) n'a ni approuvé, ni cautionné, ni testé ces modifications. En conséquence, l'USDOL/ETA ne saurait être tenu responsable, envers un tiers ou un utilisateur final, d'un dommage résultant de l'usage ou du mauvais usage des O*NET Career Exploration Tools modifiés ou de tout produit qui les intègre ou les contient.",
      "Texte original de cette mention : « Recrutini has modified all of, a portion of, or the purpose of the O*NET® Career Exploration Tools. The U.S. Department of Labor, Employment and Training Administration (USDOL/ETA) has not approved, endorsed, or tested these modifications. As such, USDOL/ETA will not be liable to any third party or end-user for any damages arising out of or from the use or misuse of the modified O*NET Career Exploration Tools or any products incorporating or containing the modified O*NET Career Exploration Tools. »",
    ],
  },
  references: [
    {
      text: "Rounds, J., Su, R., Lewis, P., & Rivkin, D. (2010). O*NET Interest Profiler Short Form Psychometric Characteristics: Summary. National Center for O*NET Development.",
      url: "https://www.onetcenter.org/reports/IPSF_Psychometric.html",
    },
    {
      text: "Rounds, J., Hoff, K., & Lewis, P. (Eds.). (2021). O*NET Interest Profiler Manual. National Center for O*NET Development.",
      url: "https://www.onetcenter.org/reports/IP_Manual.html",
    },
    {
      text: "Holland, J. L. (1997). Making vocational choices: A theory of vocational personalities and work environments (3rd ed.). Psychological Assessment Resources.",
    },
    {
      text: "Rounds, J., & Tracey, T. J. (1996). Cross-cultural structural equivalence of RIASEC models and measures. Journal of Counseling Psychology, 43(3), 310-329.",
      url: "https://doi.org/10.1037/0022-0167.43.3.310",
    },
    {
      text: "O*NET Tools Developer License.",
      url: "https://www.onetcenter.org/license_toolsdev.html",
    },
    {
      text: "O*NET 31.0 Database licence (Creative Commons Attribution 4.0).",
      url: "https://www.onetcenter.org/license_db.html",
    },
  ],
  prompt: {
    en: "How much would you like to do this activity?",
    fr: "How much would you like to do this activity?",
  },
  // The instructions are part of the instrument, so they stay in English too.
  instructions: { en: ONET_INSTRUCTIONS, fr: ONET_INSTRUCTIONS },
  requireAll: true,
};

const IPIP: InstrumentMeta = {
  id: "ipip-neo-120",
  slug: "personality",
  version: "ipip-neo-120+recrutini.1",
  category: "personality",
  itemCount: 120,
  minutes: "15-20",
  developer: "John A. Johnson (2014), from the International Personality Item Pool of Lewis R. Goldberg",
  officialName: "IPIP-NEO-120",
  languages: ["en", "fr"],
  validation: { en: "validated", fr: "adapted" },
  validationNote: {
    en: "The published English instrument, scored as documented. Its evidence comes mostly from English-speaking internet samples. It has not been validated on Tunisian candidates, and results are raw scores, not comparisons with other people.",
    fr: "Traduction française bénévole, issue d'un projet open source, dont l'exactitude n'a été vérifiée par aucun expert. L'instrument d'origine, en anglais, est validé. Cette version française ne l'est pas : lisez vos résultats comme une première indication. La version anglaise d'origine est disponible en un clic.",
  },
  title: { en: "Personality", fr: "Personnalité" },
  summary: {
    en: "One hundred and twenty short statements. You say how accurately each describes you, and get a description of five broad dimensions and thirty facets.",
    fr: "Cent vingt courtes affirmations. Vous indiquez à quel point chacune vous décrit, et vous obtenez une description sur cinq grandes dimensions et trente facettes.",
  },
  measures: {
    en: [
      "The five domains of the Five-Factor Model (Big Five): openness to experience, conscientiousness, extraversion, agreeableness and emotional reactivity (called neuroticism in the literature).",
      "Six narrower facets inside each domain.",
    ],
    fr: [
      "Les cinq domaines du modèle en cinq facteurs (Big Five) : ouverture à l'expérience, caractère consciencieux, extraversion, agréabilité et réactivité émotionnelle (appelée névrosisme dans la littérature).",
      "Six facettes plus fines à l'intérieur de chaque domaine.",
    ],
  },
  useful: {
    en: [
      "To describe how you tend to work, decide and relate to others, in words you can use in an interview or a development conversation.",
      "To notice the conditions in which you do your best work, and the ones that cost you more.",
    ],
    fr: [
      "Pour décrire votre façon habituelle de travailler, de décider et d'être en relation, avec des mots utilisables en entretien ou dans un échange de développement.",
      "Pour repérer les conditions dans lesquelles vous donnez le meilleur, et celles qui vous coûtent davantage.",
    ],
  },
  population: {
    en: "Adults aged 18 or older. A non-clinical instrument for self-understanding and professional development.",
    fr: "Adultes de 18 ans ou plus. Un instrument non clinique, destiné à la connaissance de soi et au développement professionnel.",
  },
  limitations: {
    en: [
      "It describes dimensions, not types. Most people sit somewhere in the middle of most dimensions.",
      "It is a self-report: it reflects how you see yourself today, and it can be shaped by mood or by wanting to look good.",
      "Scores are raw. They are not compared with other people, and no Tunisian norms exist.",
      "The five broad dimensions are measured more reliably than the thirty facets. In the author's large internet sample, internal consistency was .81 to .90 for the dimensions and .63 to .88 for the facets, and he advises that facet scores should probably not be used for important decisions about individuals (Johnson, 2014). Read a facet as a hint, not a measurement.",
      "It is not a clinical tool and cannot diagnose anything.",
      "It does not tell you which job to choose, and it is not a substitute for qualifications or job-related skills. Recrutini never uses it to select, rank or reject anyone.",
      "Two items ask about voting for liberal or conservative candidates, in the U.S. sense of those words. The facet they belong to should be read with caution.",
    ],
    fr: [
      "Il décrit des dimensions, pas des types. La plupart des gens se situent vers le milieu de la plupart des dimensions.",
      "C'est une auto-évaluation : elle reflète la façon dont vous vous voyez aujourd'hui, et peut être influencée par l'humeur ou par l'envie de bien paraître.",
      "Les scores sont bruts. Ils ne sont pas comparés à ceux d'autres personnes, et il n'existe pas de normes tunisiennes.",
      "Les cinq grandes dimensions sont mesurées de façon plus fiable que les trente facettes. Dans le grand échantillon en ligne de l'auteur, pour la version anglaise, la cohérence interne allait de 0,81 à 0,90 pour les dimensions et de 0,63 à 0,88 pour les facettes ; l'auteur recommande de ne pas fonder de décision importante sur un score de facette (Johnson, 2014). Lisez une facette comme un indice, pas comme une mesure.",
      "Ce n'est pas un outil clinique : il ne permet aucun diagnostic.",
      "Il ne vous dit pas quel métier choisir et ne remplace ni les qualifications ni les compétences liées au poste. Recrutini ne l'utilise jamais pour sélectionner, classer ou écarter qui que ce soit.",
      "Deux items portent sur des valeurs sociales « libérales » ou « traditionnelles », qui remplacent une question de vote propre au contexte américain. La facette concernée doit être lue avec prudence.",
    ],
  },
  licence: {
    en: "Items from the International Personality Item Pool, which are in the public domain: they may be used, translated and administered online for any purpose, commercial or not, without permission or fee.",
    fr: "Items issus de l'International Personality Item Pool, qui relèvent du domaine public : ils peuvent être utilisés, traduits et administrés en ligne pour tout usage, commercial ou non, sans autorisation ni redevance.",
  },
  references: [
    {
      text: "Johnson, J. A. (2014). Measuring thirty facets of the Five Factor Model with a 120-item public domain inventory: Development of the IPIP-NEO-120. Journal of Research in Personality, 51, 78-89.",
    },
    {
      text: "Goldberg, L. R., Johnson, J. A., Eber, H. W., Hogan, R., Ashton, M. C., Cloninger, C. R., & Gough, H. G. (2006). The International Personality Item Pool and the future of public-domain personality measures. Journal of Research in Personality, 40, 84-96.",
    },
    { text: "International Personality Item Pool.", url: "https://ipip.ori.org/" },
    {
      text: "Scoring key: Johnson's IPIP-NEO data repository, Open Science Framework.",
      url: "https://osf.io/tbmh5/",
    },
    {
      text: "Item files: Alheimsins, b5-johnson-120-ipip-neo-pi-r (MIT licence). French translation credited there to Mathew Gravel; Recrutini corrected two items whose meaning was inverted.",
      url: "https://github.com/Alheimsins/b5-johnson-120-ipip-neo-pi-r",
    },
  ],
  prompt: {
    en: "How accurately does this statement describe you?",
    fr: "À quel point cette affirmation vous décrit-elle ?",
  },
  instructions: {
    en: [
      "You will see 120 short statements, one at a time.",
      "Describe yourself as you generally are now, not as you wish to be in the future.",
      "Describe yourself as you honestly see yourself, in relation to other people you know of the same sex as you are, and roughly your same age.",
      "There are no right or wrong answers, and there is no time limit. Your first reaction is usually the most useful one.",
    ],
    fr: [
      "Vous allez voir 120 courtes affirmations, une à la fois.",
      "Décrivez-vous tel que vous êtes en général aujourd'hui, et non tel que vous aimeriez être plus tard.",
      "Décrivez-vous tel que vous vous voyez honnêtement, par rapport aux personnes que vous connaissez, du même sexe et à peu près du même âge que vous.",
      "Il n'y a ni bonnes ni mauvaises réponses, et aucune limite de temps. Votre première réaction est en général la plus utile.",
    ],
  },
  requireAll: true,
};

const REASONING: InstrumentMeta = {
  id: "reasoning-practice",
  slug: "reasoning-practice",
  version: "recrutini-reasoning-0.1",
  category: "cognitive",
  itemCount: 18,
  minutes: "15",
  developer: "Recrutini",
  officialName: "Recrutini reasoning practice (original items)",
  languages: ["en", "fr"],
  validation: { en: "experimental", fr: "experimental" },
  validationNote: {
    en: "Original exercises written by Recrutini. They have not been piloted, and their reliability and validity are unknown. They are practice material, not a test.",
    fr: "Exercices originaux rédigés par Recrutini. Ils n'ont pas été pilotés, et leur fidélité comme leur validité sont inconnues. C'est un support d'entraînement, pas un test.",
  },
  title: { en: "Reasoning practice", fr: "Entraînement au raisonnement" },
  summary: {
    en: "Eighteen numerical, verbal and logical questions of the kind used in recruitment tests, with the explanation of every answer at the end.",
    fr: "Dix-huit questions numériques, verbales et logiques du type de celles des tests de recrutement, avec l'explication de chaque réponse à la fin.",
  },
  measures: {
    en: [
      "Nothing, in the psychometric sense. These exercises let you practise three common question formats: number series and business arithmetic, verbal analogies and deductions, letter and number patterns.",
    ],
    fr: [
      "Rien, au sens psychométrique. Ces exercices vous permettent de vous entraîner à trois formats courants : séries de nombres et calculs professionnels, analogies et déductions verbales, suites de lettres et de nombres.",
    ],
  },
  useful: {
    en: [
      "To get used to the format before a real aptitude test, so the format itself does not cost you points.",
      "To read the reasoning behind each answer and spot the question types you want to practise more.",
    ],
    fr: [
      "Pour vous habituer au format avant un vrai test d'aptitude, afin que le format lui-même ne vous coûte pas de points.",
      "Pour lire le raisonnement derrière chaque réponse et repérer les types de questions à travailler davantage.",
    ],
  },
  population: {
    en: "Adults aged 18 or older who are preparing for recruitment tests.",
    fr: "Adultes de 18 ans ou plus qui se préparent à des tests de recrutement.",
  },
  limitations: {
    en: [
      "These exercises are not validated. A score here says how many of these 18 questions you solved, and nothing more.",
      "They do not measure general intelligence, and they do not predict how you would do in a job or on an employer's test.",
      "There is no comparison with other people and no pass mark.",
      "Six questions per area is too few to say anything reliable about a specific skill.",
    ],
    fr: [
      "Ces exercices ne sont pas validés. Un score indique ici combien de ces 18 questions vous avez résolues, et rien de plus.",
      "Ils ne mesurent pas l'intelligence générale et ne prédisent ni votre réussite dans un poste ni votre résultat au test d'un employeur.",
      "Il n'y a ni comparaison avec d'autres personnes ni seuil de réussite.",
      "Six questions par domaine, c'est trop peu pour dire quoi que ce soit de fiable sur une aptitude précise.",
    ],
  },
  licence: {
    en: "Original content, written by and belonging to Recrutini. No item is taken from a commercial test.",
    fr: "Contenu original, rédigé par Recrutini et lui appartenant. Aucun item n'est tiré d'un test commercial.",
  },
  references: [],
  instructions: {
    en: [
      "You will see 18 questions, one at a time: 6 numerical, 6 verbal, 6 logical.",
      "Each question has one correct answer. You may skip a question; a skipped question counts as not solved.",
      "There is no time limit. You may use paper, but try without a calculator.",
      "At the end you see which questions you solved, with the reasoning for each.",
    ],
    fr: [
      "Vous allez voir 18 questions, une à la fois : 6 numériques, 6 verbales, 6 logiques.",
      "Chaque question a une seule bonne réponse. Vous pouvez passer une question ; une question passée compte comme non résolue.",
      "Il n'y a pas de limite de temps. Vous pouvez utiliser du papier, mais essayez sans calculatrice.",
      "À la fin, vous voyez quelles questions vous avez résolues, avec le raisonnement de chacune.",
    ],
  },
  requireAll: false,
};

export const INSTRUMENTS: InstrumentMeta[] = [ONET, IPIP, REASONING];

/** The language the items are shown in to someone browsing in `locale`. */
export function adminLocale(meta: InstrumentMeta, locale: Locale): Locale {
  return meta.languages.includes(locale) ? locale : meta.languages[0];
}

/** What we may say about the version whose items are in `itemLocale`. */
export function statusOf(meta: InstrumentMeta, itemLocale: Locale): ValidationStatus {
  return meta.validation[adminLocale(meta, itemLocale)] ?? "experimental";
}

export function instrumentBySlug(slug: string) {
  return INSTRUMENTS.find((i) => i.slug === slug) ?? null;
}

export function instrumentById(id: string) {
  return INSTRUMENTS.find((i) => i.id === (id as InstrumentId)) ?? null;
}
