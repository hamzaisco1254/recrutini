import type { BigFiveDomain, L } from "../types";

/**
 * Interpretation content for the five domains and thirty facets.
 *
 * Written by Recrutini. Three rules shape every line:
 *  - a score describes a tendency in how someone answered, never a type;
 *  - both ends of a dimension have strengths and costs, and both are stated;
 *  - nothing here recommends or rules out a job, and nothing is clinical.
 *
 * Facet labels are everyday wording. The official IPIP-NEO facet names are
 * kept in `official` so the mapping to the literature stays exact.
 */

type DomainContent = {
  name: L;
  /** The official Five-Factor name, when ours is gentler. */
  official: string;
  about: L;
  /** What answering mostly "inaccurate" on this domain tends to look like. */
  lower: L;
  middle: L;
  higher: L;
  /** Possible strengths and points to watch, for each end. */
  lowerStrength: L;
  lowerWatch: L;
  higherStrength: L;
  higherWatch: L;
  facets: { name: L; official: string; about: L }[];
};

export const DOMAIN_CONTENT: Record<BigFiveDomain, DomainContent> = {
  O: {
    name: { en: "Openness to experience", fr: "Ouverture à l'expérience" },
    official: "Openness to Experience",
    about: {
      en: "Interest in ideas, imagination, aesthetics and novelty, as opposed to a preference for the familiar and the concrete.",
      fr: "Le goût des idées, de l'imagination, de l'esthétique et de la nouveauté, par opposition à une préférence pour le familier et le concret.",
    },
    lower: {
      en: "Your answers lean towards the practical and the proven. You tend to prefer clear, concrete tasks and known methods.",
      fr: "Vos réponses penchent vers le pratique et l'éprouvé. Vous préférez plutôt les tâches claires et concrètes et les méthodes connues.",
    },
    middle: {
      en: "Your answers sit between the two ends: open to new ideas when they are useful, attached to what works otherwise.",
      fr: "Vos réponses se situent entre les deux pôles : ouvert aux idées nouvelles quand elles sont utiles, attaché à ce qui fonctionne sinon.",
    },
    higher: {
      en: "Your answers lean towards curiosity and imagination. You tend to enjoy ideas, variety and unfamiliar approaches.",
      fr: "Vos réponses penchent vers la curiosité et l'imagination. Vous appréciez plutôt les idées, la variété et les approches inhabituelles.",
    },
    lowerStrength: {
      en: "Focus, realism and comfort with routine work that has to be done the same way every time.",
      fr: "La concentration, le réalisme et l'aisance dans un travail qui doit être fait de la même façon à chaque fois.",
    },
    lowerWatch: {
      en: "A new method can be dismissed before it has been tried.",
      fr: "Une méthode nouvelle peut être écartée avant d'avoir été essayée.",
    },
    higherStrength: {
      en: "Generating options, learning new fields, seeing a problem from an unusual angle.",
      fr: "Produire des options, apprendre de nouveaux domaines, voir un problème sous un angle inhabituel.",
    },
    higherWatch: {
      en: "Repetitive work can lose your attention, and a finished idea can be less attractive than the next one.",
      fr: "Le travail répétitif peut vous lasser, et une idée aboutie peut attirer moins que la suivante.",
    },
    facets: [
      {
        name: { en: "Imagination", fr: "Imagination" },
        official: "Imagination",
        about: { en: "Daydreaming and inner imagery.", fr: "La rêverie et l'imagerie intérieure." },
      },
      {
        name: { en: "Artistic interests", fr: "Intérêts artistiques" },
        official: "Artistic Interests",
        about: { en: "Sensitivity to art and beauty.", fr: "La sensibilité à l'art et à la beauté." },
      },
      {
        name: { en: "Emotional awareness", fr: "Conscience des émotions" },
        official: "Emotionality",
        about: {
          en: "Attention to your own feelings.",
          fr: "L'attention portée à vos propres émotions.",
        },
      },
      {
        name: { en: "Adventurousness", fr: "Goût de la nouveauté" },
        official: "Adventurousness",
        about: {
          en: "Preference for variety over routine.",
          fr: "La préférence pour la variété plutôt que la routine.",
        },
      },
      {
        name: { en: "Intellect", fr: "Intérêt pour les idées" },
        official: "Intellect",
        about: {
          en: "Enjoyment of abstract ideas and complex problems. This is an interest, not a measure of ability.",
          fr: "Le plaisir des idées abstraites et des problèmes complexes. C'est un intérêt, pas une mesure d'aptitude.",
        },
      },
      {
        name: { en: "Openness to changing norms", fr: "Ouverture au changement des normes" },
        official: "Liberalism",
        about: {
          en: "Readiness to question convention. Several items refer to U.S. political terms, so read this facet with caution.",
          fr: "La disposition à remettre en question les conventions. Plusieurs items renvoient à des termes politiques américains : lisez cette facette avec prudence.",
        },
      },
    ],
  },
  C: {
    name: { en: "Conscientiousness", fr: "Caractère consciencieux" },
    official: "Conscientiousness",
    about: {
      en: "Organisation, persistence and deliberation, as opposed to spontaneity and flexibility.",
      fr: "L'organisation, la persévérance et la réflexion avant d'agir, par opposition à la spontanéité et à la souplesse.",
    },
    lower: {
      en: "Your answers lean towards spontaneity. You tend to keep plans loose and adjust as you go.",
      fr: "Vos réponses penchent vers la spontanéité. Vous gardez plutôt des plans souples et vous ajustez en chemin.",
    },
    middle: {
      en: "Your answers sit between the two ends: organised when the stakes call for it, relaxed when they do not.",
      fr: "Vos réponses se situent entre les deux pôles : organisé quand l'enjeu l'exige, détendu sinon.",
    },
    higher: {
      en: "Your answers lean towards planning and follow-through. You tend to set goals, prepare and finish what you start.",
      fr: "Vos réponses penchent vers la planification et le suivi. Vous vous fixez plutôt des objectifs, vous préparez et vous terminez ce que vous commencez.",
    },
    lowerStrength: {
      en: "Adapting quickly when plans change, and starting without needing everything to be settled.",
      fr: "S'adapter vite quand les plans changent, et démarrer sans que tout soit réglé.",
    },
    lowerWatch: {
      en: "Deadlines and details can slip without an external structure.",
      fr: "Les délais et les détails peuvent glisser sans cadre extérieur.",
    },
    higherStrength: {
      en: "Reliability, preparation and steady effort over long tasks.",
      fr: "La fiabilité, la préparation et un effort régulier sur les tâches longues.",
    },
    higherWatch: {
      en: "Perfectionism can slow delivery, and sudden changes of plan can be costly for you.",
      fr: "Le perfectionnisme peut ralentir la livraison, et les changements de plan soudains peuvent vous coûter.",
    },
    facets: [
      {
        name: { en: "Self-efficacy", fr: "Sentiment d'efficacité" },
        official: "Self-Efficacy",
        about: {
          en: "Confidence in your ability to get things done.",
          fr: "La confiance dans votre capacité à mener les choses à bien.",
        },
      },
      {
        name: { en: "Orderliness", fr: "Sens de l'ordre" },
        official: "Orderliness",
        about: { en: "Preference for tidiness and structure.", fr: "La préférence pour le rangement et la structure." },
      },
      {
        name: { en: "Dutifulness", fr: "Sens du devoir" },
        official: "Dutifulness",
        about: { en: "Keeping promises and following rules.", fr: "Tenir ses engagements et respecter les règles." },
      },
      {
        name: { en: "Achievement striving", fr: "Recherche de réussite" },
        official: "Achievement-Striving",
        about: { en: "Setting demanding goals and working towards them.", fr: "Se fixer des objectifs exigeants et y travailler." },
      },
      {
        name: { en: "Self-discipline", fr: "Autodiscipline" },
        official: "Self-Discipline",
        about: { en: "Starting tasks and staying on them.", fr: "Se mettre au travail et s'y tenir." },
      },
      {
        name: { en: "Cautiousness", fr: "Prudence" },
        official: "Cautiousness",
        about: { en: "Thinking before acting.", fr: "Réfléchir avant d'agir." },
      },
    ],
  },
  E: {
    name: { en: "Extraversion", fr: "Extraversion" },
    official: "Extraversion",
    about: {
      en: "Energy drawn from company, activity and stimulation, as opposed to quiet and time alone.",
      fr: "L'énergie tirée de la compagnie, de l'activité et de la stimulation, par opposition au calme et au temps passé seul.",
    },
    lower: {
      en: "Your answers lean towards quiet and independence. You tend to recharge alone and to speak when you have something to say.",
      fr: "Vos réponses penchent vers le calme et l'indépendance. Vous vous ressourcez plutôt seul et vous parlez quand vous avez quelque chose à dire.",
    },
    middle: {
      en: "Your answers sit between the two ends: comfortable with people and with time alone, depending on the day.",
      fr: "Vos réponses se situent entre les deux pôles : à l'aise avec les autres comme seul, selon les jours.",
    },
    higher: {
      en: "Your answers lean towards sociability and activity. You tend to seek company, take the floor and keep a fast pace.",
      fr: "Vos réponses penchent vers la sociabilité et l'activité. Vous recherchez plutôt la compagnie, prenez la parole et gardez un rythme soutenu.",
    },
    lowerStrength: {
      en: "Sustained concentration, listening, and work that needs long stretches without interruption.",
      fr: "La concentration durable, l'écoute et le travail qui demande de longues plages sans interruption.",
    },
    lowerWatch: {
      en: "Your contribution can go unnoticed if you do not make it visible.",
      fr: "Votre contribution peut passer inaperçue si vous ne la rendez pas visible.",
    },
    higherStrength: {
      en: "Building contacts, energising a group and speaking up early.",
      fr: "Créer des contacts, dynamiser un groupe et prendre la parole tôt.",
    },
    higherWatch: {
      en: "Long solitary tasks can drain you, and quieter colleagues may need space you do not notice they lack.",
      fr: "Les longues tâches solitaires peuvent vous peser, et des collègues plus discrets peuvent manquer d'un espace que vous ne voyez pas.",
    },
    facets: [
      {
        name: { en: "Friendliness", fr: "Chaleur" },
        official: "Friendliness",
        about: { en: "Ease in making contact with people.", fr: "La facilité à entrer en contact avec les autres." },
      },
      {
        name: { en: "Gregariousness", fr: "Goût de la compagnie" },
        official: "Gregariousness",
        about: { en: "Liking groups and crowds.", fr: "Le plaisir des groupes et de la foule." },
      },
      {
        name: { en: "Assertiveness", fr: "Affirmation de soi" },
        official: "Assertiveness",
        about: { en: "Taking charge and speaking up.", fr: "Prendre les choses en main et s'exprimer." },
      },
      {
        name: { en: "Activity level", fr: "Niveau d'activité" },
        official: "Activity Level",
        about: { en: "Pace and busyness.", fr: "Le rythme et le degré d'occupation." },
      },
      {
        name: { en: "Excitement seeking", fr: "Recherche de sensations" },
        official: "Excitement-Seeking",
        about: { en: "Appetite for thrill and stimulation.", fr: "L'appétit pour les sensations et la stimulation." },
      },
      {
        name: { en: "Cheerfulness", fr: "Gaieté" },
        official: "Cheerfulness",
        about: { en: "Frequency of positive mood.", fr: "La fréquence de l'humeur positive." },
      },
    ],
  },
  A: {
    name: { en: "Agreeableness", fr: "Agréabilité" },
    official: "Agreeableness",
    about: {
      en: "Trust, cooperation and concern for others, as opposed to scepticism and competitiveness.",
      fr: "La confiance, la coopération et le souci des autres, par opposition au scepticisme et à l'esprit de compétition.",
    },
    lower: {
      en: "Your answers lean towards directness and scepticism. You tend to challenge, negotiate hard and put the result first.",
      fr: "Vos réponses penchent vers la franchise et le scepticisme. Vous avez plutôt tendance à contester, à négocier ferme et à faire passer le résultat d'abord.",
    },
    middle: {
      en: "Your answers sit between the two ends: cooperative by default, firm when something matters.",
      fr: "Vos réponses se situent entre les deux pôles : coopératif par défaut, ferme quand quelque chose compte.",
    },
    higher: {
      en: "Your answers lean towards cooperation and consideration. You tend to trust, help and look for agreement.",
      fr: "Vos réponses penchent vers la coopération et l'attention aux autres. Vous avez plutôt tendance à faire confiance, à aider et à chercher l'accord.",
    },
    lowerStrength: {
      en: "Holding a position under pressure, giving blunt feedback, spotting what does not add up.",
      fr: "Tenir une position sous pression, donner un retour sans détour, repérer ce qui ne tient pas.",
    },
    lowerWatch: {
      en: "Others can read directness as hostility, which costs cooperation later.",
      fr: "Les autres peuvent lire la franchise comme de l'hostilité, ce qui coûte ensuite en coopération.",
    },
    higherStrength: {
      en: "Building trust, supporting colleagues and keeping a team working together.",
      fr: "Créer la confiance, soutenir les collègues et maintenir la cohésion d'une équipe.",
    },
    higherWatch: {
      en: "Saying no, negotiating for yourself and delivering bad news can be harder.",
      fr: "Dire non, négocier pour soi et annoncer une mauvaise nouvelle peuvent être plus difficiles.",
    },
    facets: [
      {
        name: { en: "Trust", fr: "Confiance" },
        official: "Trust",
        about: { en: "Assuming good intentions in others.", fr: "Prêter de bonnes intentions aux autres." },
      },
      {
        name: { en: "Straightforwardness", fr: "Droiture" },
        official: "Morality",
        about: { en: "Being candid and not using people.", fr: "Être franc et ne pas se servir des autres." },
      },
      {
        name: { en: "Altruism", fr: "Altruisme" },
        official: "Altruism",
        about: { en: "Finding helping others rewarding.", fr: "Trouver gratifiant d'aider les autres." },
      },
      {
        name: { en: "Cooperation", fr: "Coopération" },
        official: "Cooperation",
        about: { en: "Avoiding confrontation.", fr: "Éviter la confrontation." },
      },
      {
        name: { en: "Modesty", fr: "Modestie" },
        official: "Modesty",
        about: { en: "Not putting yourself forward.", fr: "Ne pas se mettre en avant." },
      },
      {
        name: { en: "Sympathy", fr: "Compassion" },
        official: "Sympathy",
        about: { en: "Being moved by others' needs.", fr: "Être touché par les besoins des autres." },
      },
    ],
  },
  N: {
    name: { en: "Emotional reactivity", fr: "Réactivité émotionnelle" },
    official: "Neuroticism",
    about: {
      en: "How readily and how strongly worry, irritation or discouragement arise under pressure. Called Neuroticism in the research literature. It is a normal personality dimension, not a diagnosis.",
      fr: "La facilité et l'intensité avec lesquelles l'inquiétude, l'irritation ou le découragement apparaissent sous pression. Appelée névrosisme dans la littérature scientifique. C'est une dimension normale de la personnalité, pas un diagnostic.",
    },
    lower: {
      en: "Your answers lean towards calm. You tend to stay even under pressure and to recover quickly from setbacks.",
      fr: "Vos réponses penchent vers le calme. Vous restez plutôt stable sous pression et vous vous remettez vite d'un revers.",
    },
    middle: {
      en: "Your answers sit between the two ends: generally steady, with stress showing in demanding periods.",
      fr: "Vos réponses se situent entre les deux pôles : généralement stable, avec un stress qui se voit dans les périodes exigeantes.",
    },
    higher: {
      en: "Your answers lean towards sensitivity to stress. You tend to feel pressure, worry or frustration more readily or more strongly.",
      fr: "Vos réponses penchent vers une sensibilité au stress. Vous ressentez plutôt la pression, l'inquiétude ou la frustration plus vite ou plus fort.",
    },
    lowerStrength: {
      en: "Composure in a crisis and steadiness that others can lean on.",
      fr: "Le sang-froid en situation de crise et une stabilité sur laquelle les autres peuvent s'appuyer.",
    },
    lowerWatch: {
      en: "Risks that worry others may register late, and your calm can read as indifference.",
      fr: "Des risques qui inquiètent les autres peuvent être perçus tard, et votre calme peut passer pour de l'indifférence.",
    },
    higherStrength: {
      en: "Early detection of problems, careful preparation and sensitivity to how situations feel.",
      fr: "Le repérage précoce des problèmes, une préparation soignée et la sensibilité au climat d'une situation.",
    },
    higherWatch: {
      en: "High-pressure periods cost you more energy. Preparation and recovery time are worth planning for.",
      fr: "Les périodes de forte pression vous coûtent plus d'énergie. La préparation et le temps de récupération méritent d'être prévus.",
    },
    facets: [
      {
        name: { en: "Worry", fr: "Inquiétude" },
        official: "Anxiety",
        about: { en: "Tendency to worry about what might go wrong.", fr: "La tendance à s'inquiéter de ce qui pourrait mal tourner." },
      },
      {
        name: { en: "Irritability", fr: "Irritabilité" },
        official: "Anger",
        about: { en: "How easily frustration turns into anger.", fr: "La facilité avec laquelle la frustration devient colère." },
      },
      {
        name: { en: "Low mood", fr: "Humeur basse" },
        official: "Depression",
        about: {
          en: "Tendency to feel discouraged. A personality facet, not a measure of depression.",
          fr: "La tendance à se sentir découragé. Une facette de personnalité, pas une mesure de la dépression.",
        },
      },
      {
        name: { en: "Self-consciousness", fr: "Gêne en société" },
        official: "Self-Consciousness",
        about: { en: "Unease about being observed or judged.", fr: "Le malaise à l'idée d'être observé ou jugé." },
      },
      {
        name: { en: "Impulse control difficulty", fr: "Difficulté à résister aux envies" },
        official: "Immoderation",
        about: { en: "Difficulty resisting cravings and urges.", fr: "La difficulté à résister aux envies et aux impulsions." },
      },
      {
        name: { en: "Sensitivity to pressure", fr: "Sensibilité à la pression" },
        official: "Vulnerability",
        about: { en: "Feeling overwhelmed when demands pile up.", fr: "Le sentiment d'être dépassé quand les exigences s'accumulent." },
      },
    ],
  },
};
