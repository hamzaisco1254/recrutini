import type { L, RiasecArea } from "../types";

/**
 * Interpretation content for the six interest areas.
 *
 * Everything here that comes from O*NET comes from the O*NET 31.0 Database
 * (CC BY 4.0), not from the Interest Profiler's own score report:
 *
 *  - AREA_WORK and AREA_FIELDS are the two sentences of each Career Interest
 *    Type description in the Content Model Reference (elements 1.B.1.a to
 *    1.B.1.f), verbatim in English;
 *  - OCCUPATIONS are listed under their first interest high-point (element
 *    1.B.1.g in the Career Interest Types file) with their Job Zone, both
 *    checked against the 31.0 files on 28 November 2026.
 *
 * French text is Recrutini's translation of that database content, which its
 * licence allows with attribution. The list of occupations is a selection:
 * occupations that barely exist in Tunisia were left out, none was added and
 * none was moved to another area or zone.
 *
 * When O*NET publishes a new database release, re-check the occupations
 * against it and update the version named in the attribution.
 */

export const ONET_DB_VERSION = "31.0";

export const AREA_NAME: Record<RiasecArea, L> = {
  R: { en: "Realistic", fr: "Réaliste" },
  I: { en: "Investigative", fr: "Investigateur" },
  A: { en: "Artistic", fr: "Artistique" },
  S: { en: "Social", fr: "Social" },
  E: { en: "Enterprising", fr: "Entreprenant" },
  C: { en: "Conventional", fr: "Conventionnel" },
};

/** What the work involves. First sentence of the database description. */
export const AREA_WORK: Record<RiasecArea, L> = {
  R: {
    en: "Work involves designing, building, or repairing of equipment, materials, or structures, engaging in physical activity, or working outdoors.",
    fr: "Le travail consiste à concevoir, construire ou réparer des équipements, des matériaux ou des structures, à exercer une activité physique ou à travailler en plein air.",
  },
  I: {
    en: "Work involves studying and researching non-living objects, living organisms, disease or other forms of impairment, or human behavior.",
    fr: "Le travail consiste à étudier et à mener des recherches sur des objets inanimés, des organismes vivants, des maladies ou d'autres formes d'atteinte, ou sur le comportement humain.",
  },
  A: {
    en: "Work involves creating original visual artwork, performances, written works, food, or music for a variety of media, or applying artistic principles to the design of various objects and materials.",
    fr: "Le travail consiste à créer des œuvres visuelles, des spectacles, des écrits, des plats ou de la musique originaux pour différents supports, ou à appliquer des principes artistiques à la conception d'objets et de matériaux variés.",
  },
  S: {
    en: "Work involves helping, teaching, advising, assisting, or providing service to others.",
    fr: "Le travail consiste à aider, enseigner, conseiller, assister ou rendre service aux autres.",
  },
  E: {
    en: "Work involves managing, negotiating, marketing, or selling, typically in a business setting, or leading or advising people in political and legal situations.",
    fr: "Le travail consiste à gérer, négocier, commercialiser ou vendre, le plus souvent en entreprise, ou à diriger ou conseiller des personnes dans des situations politiques et juridiques.",
  },
  C: {
    en: "Work involves following procedures and regulations to organize information or data, typically in a business setting.",
    fr: "Le travail consiste à suivre des procédures et des réglementations pour organiser des informations ou des données, le plus souvent en entreprise.",
  },
};

/** Where such work is found. Second sentence of the database description. */
export const AREA_FIELDS: Record<RiasecArea, L> = {
  R: {
    en: "Realistic occupations are often associated with engineering, mechanics and electronics, construction, woodworking, transportation, machine operation, agriculture, animal services, physical or manual labor, athletics, or protective services.",
    fr: "Les métiers réalistes sont souvent liés à l'ingénierie, à la mécanique et à l'électronique, au bâtiment, au travail du bois, au transport, à la conduite de machines, à l'agriculture, aux soins aux animaux, au travail physique ou manuel, au sport ou aux services de protection et de sécurité.",
  },
  I: {
    en: "Investigative occupations are often associated with physical, life, medical, or social sciences, and can be found in the fields of humanities, mathematics/statistics, information technology, or health care service.",
    fr: "Les métiers investigateurs sont souvent liés aux sciences physiques, aux sciences de la vie, aux sciences médicales ou aux sciences sociales, et se rencontrent dans les lettres et sciences humaines, les mathématiques et la statistique, l'informatique ou les services de santé.",
  },
  A: {
    en: "Artistic occupations are often associated with visual arts, applied arts and design, performing arts, music, creative writing, media, or culinary art.",
    fr: "Les métiers artistiques sont souvent liés aux arts visuels, aux arts appliqués et au design, aux arts du spectacle, à la musique, à l'écriture créative, aux médias ou à l'art culinaire.",
  },
  S: {
    en: "Social occupations are often associated with social, health care, personal service, teaching/education, or religious activities.",
    fr: "Les métiers sociaux sont souvent liés à l'action sociale, à la santé, aux services à la personne, à l'enseignement et à l'éducation, ou aux activités religieuses.",
  },
  E: {
    en: "Enterprising occupations are often associated with business initiatives, sales, marketing/advertising, finance, management/administration, professional advising, public speaking, politics, or law.",
    fr: "Les métiers entreprenants sont souvent liés à la création et au développement d'activités, à la vente, au marketing et à la publicité, à la finance, à la gestion et à l'administration, au conseil, à la prise de parole en public, à la politique ou au droit.",
  },
  C: {
    en: "Conventional occupations are often associated with office work, accounting, mathematics/statistics, information technology, finance, or human resources.",
    fr: "Les métiers conventionnels sont souvent liés au travail de bureau, à la comptabilité, aux mathématiques et à la statistique, à l'informatique, à la finance ou aux ressources humaines.",
  },
};

/**
 * Questions to take into the real world. Written by Recrutini: these are
 * exploration prompts, not findings of the instrument.
 */
export const AREA_EXPLORE: Record<RiasecArea, L<string[]>> = {
  R: {
    en: [
      "Visit a workshop, a site or a plant and watch a full working day, not the highlights.",
      "Ask a technician or an engineer which part of the job is hands-on and which part is paperwork.",
    ],
    fr: [
      "Visitez un atelier, un chantier ou une usine et observez une journée entière, pas seulement les temps forts.",
      "Demandez à un technicien ou à un ingénieur quelle part du métier est manuelle et quelle part est administrative.",
    ],
  },
  I: {
    en: [
      "Read one recent paper or technical report in a field that attracts you, start to finish.",
      "Ask someone in research or analysis how much of their week is thinking and how much is reporting.",
    ],
    fr: [
      "Lisez en entier un article ou un rapport technique récent dans un domaine qui vous attire.",
      "Demandez à une personne qui fait de la recherche ou de l'analyse quelle part de sa semaine va à la réflexion et quelle part au compte rendu.",
    ],
  },
  A: {
    en: [
      "Build a small portfolio: three finished pieces tell you more than thirty ideas.",
      "Ask a working designer, editor or musician how they are paid and by whom.",
    ],
    fr: [
      "Constituez un petit portfolio : trois réalisations abouties en disent plus que trente idées.",
      "Demandez à un designer, un monteur ou un musicien en activité comment il est payé, et par qui.",
    ],
  },
  S: {
    en: [
      "Volunteer for a few weeks in teaching, care or community work and note what tires you and what feeds you.",
      "Ask a teacher or a nurse what they wish they had known before choosing the job.",
    ],
    fr: [
      "Faites quelques semaines de bénévolat dans l'enseignement, le soin ou l'associatif, et notez ce qui vous fatigue et ce qui vous nourrit.",
      "Demandez à un enseignant ou à un infirmier ce qu'il aurait aimé savoir avant de choisir ce métier.",
    ],
  },
  E: {
    en: [
      "Sell something real, even small, and see how you feel about asking for the sale.",
      "Ask a manager or a founder what they spend their time on that nobody warned them about.",
    ],
    fr: [
      "Vendez quelque chose de réel, même modeste, et observez ce que vous ressentez au moment de conclure.",
      "Demandez à un manager ou à un fondateur à quoi il passe du temps sans que personne ne l'ait prévenu.",
    ],
  },
  C: {
    en: [
      "Take on a task that needs accuracy over weeks, such as keeping the accounts of a club, and see if it holds your attention.",
      "Ask an accountant or a data administrator what a good day and a bad day look like.",
    ],
    fr: [
      "Prenez en charge une tâche qui demande de la rigueur sur plusieurs semaines, comme la comptabilité d'un club, et voyez si elle retient votre attention.",
      "Demandez à un comptable ou à un administrateur de données à quoi ressemblent une bonne et une mauvaise journée.",
    ],
  },
};

/**
 * O*NET Job Zones group occupations by how much preparation they usually
 * need. The 31.0 database has four levels: the former zones 1 and 2 are one
 * ("Job Zone 1-2: Very Little to Some Preparation Needed"), stored as 2.
 * The plain descriptions are ours, and avoid naming U.S. diplomas: no
 * equivalence with Tunisian qualifications is claimed.
 */
export const JOB_ZONES: { zone: number; title: L; plain: L }[] = [
  {
    zone: 2,
    title: { en: "Very little to some preparation needed", fr: "Peu ou pas de préparation" },
    plain: {
      en: "Learned on the job in days or months, sometimes after secondary education or a short training.",
      fr: "S'apprend sur le poste en quelques jours ou quelques mois, parfois après un niveau secondaire ou une courte formation.",
    },
  },
  {
    zone: 3,
    title: { en: "Medium preparation needed", fr: "Préparation moyenne" },
    plain: {
      en: "Usually vocational training or a short post-secondary diploma, plus experience.",
      fr: "En général une formation professionnelle ou un diplôme court après le bac, plus de l'expérience.",
    },
  },
  {
    zone: 4,
    title: { en: "High preparation needed", fr: "Préparation importante" },
    plain: {
      en: "Usually a university degree and several years of experience.",
      fr: "En général un diplôme universitaire et plusieurs années d'expérience.",
    },
  },
  {
    zone: 5,
    title: { en: "Extensive preparation needed", fr: "Préparation très longue" },
    plain: {
      en: "Usually long university studies, often a master's degree, a doctorate or a professional qualification.",
      fr: "En général de longues études universitaires, souvent un master, un doctorat ou un titre professionnel.",
    },
  },
];

type Occ = [zone: number, en: string, fr: string];

export const OCCUPATIONS: Record<RiasecArea, Occ[]> = {
  R: [
    [2, "Agricultural Equipment Operators", "Conducteurs d'engins agricoles"],
    [2, "Landscaping & Groundskeeping Workers", "Ouvriers paysagistes et jardiniers"],
    [2, "Plasterers & Stucco Masons", "Plâtriers"],
    [2, "Bakers", "Boulangers"],
    [2, "Cooks, Restaurant", "Cuisiniers de restaurant"],
    [2, "Solar Photovoltaic Installers", "Installateurs de panneaux photovoltaïques"],
    [2, "Telecommunications Line Installers & Repairers", "Installateurs et réparateurs de lignes de télécommunications"],
    [3, "Electricians", "Électriciens"],
    [3, "Heating, Air Conditioning, & Refrigeration Mechanics & Installers", "Techniciens en chauffage, climatisation et froid"],
    [3, "Audio & Video Technicians", "Techniciens audio et vidéo"],
    [3, "Medical & Clinical Laboratory Technicians", "Techniciens de laboratoire médical"],
    [3, "Radiologic Technologists & Technicians", "Techniciens en radiologie"],
    [4, "Civil Engineers", "Ingénieurs en génie civil"],
    [4, "Mechanical Engineers", "Ingénieurs en mécanique"],
    [4, "Electronics Engineers, Except Computer", "Ingénieurs en électronique"],
    [4, "Chemical Engineers", "Ingénieurs chimistes"],
    [4, "Airline Pilots, Copilots, & Flight Engineers", "Pilotes de ligne et copilotes"],
    [5, "Architects, Except Landscape & Naval", "Architectes"],
  ],
  I: [
    [3, "Chemical Technicians", "Techniciens chimistes"],
    [3, "Forensic Science Technicians", "Techniciens de police scientifique"],
    [4, "Computer Systems Analysts", "Analystes de systèmes informatiques"],
    [4, "Data Scientists", "Data scientists"],
    [4, "Chemists", "Chimistes"],
    [4, "Bioengineers & Biomedical Engineers", "Ingénieurs biomédicaux"],
    [4, "Food Scientists & Technologists", "Ingénieurs et technologues en agroalimentaire"],
    [4, "Environmental Scientists & Specialists, Including Health", "Spécialistes de l'environnement"],
    [4, "Clinical Research Coordinators", "Coordinateurs de recherche clinique"],
    [5, "Economists", "Économistes"],
    [5, "Medical Scientists, Except Epidemiologists", "Chercheurs en sciences médicales"],
    [5, "Operations Research Analysts", "Analystes en recherche opérationnelle"],
    [5, "Industrial-Organizational Psychologists", "Psychologues du travail et des organisations"],
    [5, "Audiologists", "Audiologistes"],
    [5, "Veterinarians", "Vétérinaires"],
  ],
  A: [
    [2, "Actors", "Comédiens"],
    [3, "Fashion Designers", "Stylistes de mode"],
    [3, "Craft Artists", "Artisans d'art"],
    [3, "Camera Operators, Television, Video, & Film", "Cadreurs (télévision, vidéo, cinéma)"],
    [4, "Graphic Designers", "Graphistes"],
    [4, "Interior Designers", "Architectes d'intérieur"],
    [4, "Editors", "Rédacteurs et secrétaires de rédaction"],
    [4, "Film & Video Editors", "Monteurs film et vidéo"],
    [4, "News Analysts, Reporters, & Journalists", "Journalistes"],
    [4, "Writers & Authors", "Écrivains et auteurs"],
    [4, "Video Game Designers", "Concepteurs de jeux vidéo"],
    [4, "Musicians & Singers", "Musiciens et chanteurs"],
    [5, "Set & Exhibit Designers", "Scénographes"],
  ],
  S: [
    [2, "Childcare Workers", "Auxiliaires de la petite enfance"],
    [2, "Home Health Aides", "Aides à domicile"],
    [2, "Travel Guides", "Accompagnateurs de voyages"],
    [3, "Emergency Medical Technicians", "Ambulanciers et secouristes"],
    [3, "Preschool Teachers, Except Special Education", "Éducateurs de jardin d'enfants"],
    [3, "Dental Hygienists", "Hygiénistes dentaires"],
    [3, "Tour Guides & Escorts", "Guides touristiques"],
    [4, "Elementary School Teachers, Except Special Education", "Enseignants du primaire"],
    [4, "Registered Nurses", "Infirmiers"],
    [4, "Training & Development Specialists", "Spécialistes de la formation"],
    [4, "Child, Family, & School Social Workers", "Assistants sociaux (enfance, famille, école)"],
    [4, "Coaches & Scouts", "Entraîneurs sportifs"],
    [5, "Clinical & Counseling Psychologists", "Psychologues cliniciens"],
    [5, "Educational, Guidance, & Career Counselors & Advisors", "Conseillers d'orientation"],
    [5, "Dietitians & Nutritionists", "Diététiciens et nutritionnistes"],
    [5, "Occupational Therapists", "Ergothérapeutes"],
    [5, "Midwives", "Sages-femmes"],
  ],
  E: [
    [2, "Door-to-Door Sales Workers, News & Street Vendors, & Related Workers", "Vendeurs ambulants et à domicile"],
    [2, "Retail Salespersons", "Vendeurs en magasin"],
    [2, "First-Line Supervisors of Retail Sales Workers", "Responsables d'équipe de vente"],
    [2, "Food Service Managers", "Gérants de restauration"],
    [2, "Real Estate Sales Agents", "Agents immobiliers"],
    [3, "Chefs & Head Cooks", "Chefs de cuisine"],
    [3, "Travel Agents", "Agents de voyages"],
    [3, "Administrative Services Managers", "Responsables des services administratifs"],
    [4, "Human Resources Specialists", "Chargés de ressources humaines"],
    [4, "Marketing Managers", "Responsables marketing"],
    [4, "Financial Managers", "Directeurs financiers"],
    [4, "Information Technology Project Managers", "Chefs de projet informatique"],
    [4, "Construction Managers", "Conducteurs de travaux"],
    [4, "Public Relations Specialists", "Chargés de relations publiques"],
    [5, "Lawyers", "Avocats"],
    [5, "Chief Executives", "Dirigeants d'entreprise"],
  ],
  C: [
    [2, "Cashiers", "Caissiers"],
    [2, "Customer Service Representatives", "Chargés de clientèle"],
    [2, "Receptionists & Information Clerks", "Réceptionnistes et agents d'accueil"],
    [2, "Tellers", "Guichetiers de banque"],
    [3, "Bookkeeping, Accounting, & Auditing Clerks", "Aides-comptables"],
    [3, "Pharmacy Technicians", "Préparateurs en pharmacie"],
    [3, "Computer User Support Specialists", "Techniciens de support informatique"],
    [3, "Paralegals & Legal Assistants", "Assistants juridiques"],
    [4, "Accountants & Auditors", "Comptables et auditeurs"],
    [4, "Database Administrators", "Administrateurs de bases de données"],
    [4, "Information Security Analysts", "Analystes en sécurité informatique"],
    [4, "Logisticians", "Logisticiens"],
    [4, "Industrial Engineers", "Ingénieurs en génie industriel"],
    [4, "Management Analysts", "Consultants en organisation"],
    [5, "Librarians & Media Collections Specialists", "Bibliothécaires et documentalistes"],
    [5, "Archivists", "Archivistes"],
  ],
};

/**
 * The two notices the licences require, word for word in English: one for the
 * instrument (O*NET Tools Developer License) and one for the database content
 * (CC BY 4.0). They must stay on every page that shows O*NET content, on the
 * first screen of the sitting and in the README.
 */
const ONET_NOTICE_EN =
  "This page includes information from the O*NET Career Exploration Tools by the U.S. Department of Labor, Employment and Training Administration (USDOL/ETA). Used under the O*NET Tools Developer License. This page includes information from the O*NET 31.0 Database by USDOL/ETA. Used under the CC BY 4.0 license. O*NET® is a trademark of USDOL/ETA. Recrutini has modified all or some of this information. USDOL/ETA has not approved, endorsed, or tested these modifications.";

export const ONET_ATTRIBUTION: L = {
  en: ONET_NOTICE_EN,
  // The French reading comes first; the required English wording follows it.
  fr: `Cette page contient des informations issues des O*NET Career Exploration Tools du U.S. Department of Labor, Employment and Training Administration (USDOL/ETA), utilisées sous la licence O*NET Tools Developer License, et des informations issues de la base de données O*NET 31.0 de l'USDOL/ETA, utilisées sous licence CC BY 4.0. O*NET® est une marque de l'USDOL/ETA. Recrutini a modifié tout ou partie de ces informations. L'USDOL/ETA n'a ni approuvé, ni cautionné, ni testé ces modifications. Mention d'origine : ${ONET_NOTICE_EN}`,
};
